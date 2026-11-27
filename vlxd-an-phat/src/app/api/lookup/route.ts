import { NextResponse } from "next/server";
import { findByCode } from "@/lib/store";
import { phoneSchema } from "@/lib/validation";
import { checkLookupRate, tooLarge } from "@/lib/antispam";
import { ORDER_STATUS_LABEL, QUOTE_STATUS_LABEL, type OrderStatus, type QuoteStatus } from "@/lib/types";

export const runtime = "nodejs";

/** Tra cứu trạng thái: cần đúng cả mã yêu cầu và số điện thoại đã đăng ký */
export async function POST(req: Request) {
  if (!checkLookupRate(req)) return NextResponse.json({ ok: false, message: "Thử lại sau 1 phút." }, { status: 429 });
  if (tooLarge(req, 4 * 1024)) return NextResponse.json({ ok: false, message: "Dữ liệu quá lớn." }, { status: 413 });
  let body: { code?: string; phone?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Dữ liệu không hợp lệ." }, { status: 400 });
  }
  const phone = phoneSchema.safeParse(body.phone ?? "");
  const code = String(body.code ?? "").trim().toUpperCase();
  if (!phone.success || !/^(BG|DH)-\d{6}-[A-Z0-9]{4}$/.test(code)) {
    return NextResponse.json({ ok: false, message: "Mã yêu cầu hoặc số điện thoại không hợp lệ." }, { status: 422 });
  }
  const rec = await findByCode(code);
  if (!rec || rec.contact.phone !== phone.data) {
    return NextResponse.json({ ok: false, message: "Không tìm thấy yêu cầu khớp với mã và số điện thoại." }, { status: 404 });
  }
  const label = rec.kind === "quote" ? QUOTE_STATUS_LABEL[rec.status as QuoteStatus] : ORDER_STATUS_LABEL[rec.status as OrderStatus];
  return NextResponse.json({
    ok: true,
    kind: rec.kind,
    code: rec.code,
    createdAt: rec.createdAt,
    status: rec.status,
    statusLabel: label,
    itemCount: rec.items.length,
    history: rec.history.map((h) => ({
      at: h.at,
      label: rec.kind === "quote" ? QUOTE_STATUS_LABEL[h.status as QuoteStatus] : ORDER_STATUS_LABEL[h.status as OrderStatus],
    })),
  });
}
