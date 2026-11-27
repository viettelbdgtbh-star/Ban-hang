import { NextResponse } from "next/server";
import { orderSchema, fieldErrors } from "@/lib/validation";
import { checkSpam, recordSubmission, tooLarge } from "@/lib/antispam";
import { insert, makeCode } from "@/lib/store";
import { productById } from "@/data/catalog";
import type { OrderRecord } from "@/lib/types";

export const runtime = "nodejs";

function fail(status: number, message: string, errors?: Record<string, string>) {
  return NextResponse.json({ ok: false, message, errors }, { status });
}

export async function POST(req: Request) {
  if (tooLarge(req, 64 * 1024)) return fail(413, "Dữ liệu gửi lên quá lớn.");
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail(400, "Dữ liệu gửi lên không hợp lệ.");
  }
  const spam = checkSpam(req, body.website, body.startedAt);
  if (!spam.ok) return fail(spam.status, spam.message);

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) return fail(422, "Vui lòng kiểm tra lại các trường được đánh dấu.", fieldErrors(parsed.error));
  const d = parsed.data;

  // Máy chủ tự tra giá từ catalog — không tin giá do trình duyệt gửi
  const items = [];
  for (const i of d.items) {
    const prod = productById(i.productId);
    if (!prod) return fail(422, "Giỏ hàng có sản phẩm không còn tồn tại. Vui lòng tải lại trang.");
    items.push({ productId: prod.id, sku: prod.sku, name: prod.name, quantity: i.quantity, unit: prod.unit, unitPrice: prod.price });
  }
  const priced = items.filter((i) => i.unitPrice != null);
  const hasUnpricedItems = priced.length < items.length;
  const subtotal = priced.length ? priced.reduce((s, i) => s + (i.unitPrice as number) * i.quantity, 0) : null;
  const status = hasUnpricedItems ? "cho-bao-gia" : "cho-xac-nhan";
  const now = new Date().toISOString();

  const rec: OrderRecord = {
    kind: "order",
    code: makeCode("DH"),
    createdAt: now,
    status,
    contact: d.contact,
    delivery: d.delivery,
    items,
    subtotal,
    hasUnpricedItems,
    paymentMethod: "sau-xac-nhan",
    note: d.note,
    history: [{ at: now, status }],
  };

  try {
    const saved = await insert("order", rec);
    recordSubmission(req);
    return NextResponse.json({ ok: true, code: saved.code, status: saved.status, hasUnpricedItems }, { status: 201 });
  } catch (e) {
    console.error("[orders] save failed", e);
    return fail(500, "Hệ thống chưa lưu được yêu cầu đặt hàng. Vui lòng thử lại hoặc liên hệ trực tiếp.");
  }
}
