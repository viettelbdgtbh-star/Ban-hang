import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { quoteSchema, fieldErrors } from "@/lib/validation";
import { checkSpam, recordSubmission, tooLarge } from "@/lib/antispam";
import { insert, makeCode, UPLOAD_DIR } from "@/lib/store";
import { productById } from "@/data/catalog";
import type { Attachment, QuoteRecord } from "@/lib/types";

export const runtime = "nodejs";

const MAX_FILE = 5 * 1024 * 1024;
const ALLOWED: Record<string, { mime: string[]; magic?: number[][] }> = {
  pdf: { mime: ["application/pdf"], magic: [[0x25, 0x50, 0x44, 0x46]] },
  jpg: { mime: ["image/jpeg"], magic: [[0xff, 0xd8, 0xff]] },
  jpeg: { mime: ["image/jpeg"], magic: [[0xff, 0xd8, 0xff]] },
  png: { mime: ["image/png"], magic: [[0x89, 0x50, 0x4e, 0x47]] },
  webp: { mime: ["image/webp"], magic: [[0x52, 0x49, 0x46, 0x46]] },
  xlsx: { mime: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"], magic: [[0x50, 0x4b, 0x03, 0x04]] },
  docx: { mime: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"], magic: [[0x50, 0x4b, 0x03, 0x04]] },
  xls: { mime: ["application/vnd.ms-excel"], magic: [[0xd0, 0xcf, 0x11, 0xe0]] },
  csv: { mime: ["text/csv", "application/vnd.ms-excel", "text/plain"] },
};

function fail(status: number, message: string, errors?: Record<string, string>) {
  return NextResponse.json({ ok: false, message, errors }, { status });
}

export async function POST(req: Request) {
  if (tooLarge(req, 6 * 1024 * 1024)) return fail(413, "Dữ liệu gửi lên quá lớn (tối đa 5MB tệp đính kèm).");
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return fail(400, "Dữ liệu gửi lên không hợp lệ.");
  }

  const spam = checkSpam(req, form.get("website"), form.get("startedAt"));
  if (!spam.ok) return fail(spam.status, spam.message);

  let payload: unknown;
  try {
    payload = JSON.parse(String(form.get("payload") ?? ""));
  } catch {
    return fail(400, "Dữ liệu gửi lên không hợp lệ.");
  }

  const file = form.get("attachment");
  const hasFile = file instanceof File && file.size > 0;
  const parsed = quoteSchema.safeParse({ ...(payload as object), hasAttachment: hasFile });
  if (!parsed.success) return fail(422, "Vui lòng kiểm tra lại các trường được đánh dấu.", fieldErrors(parsed.error));

  // Kiểm tra & lưu tệp đính kèm (nếu có)
  let attachment: Attachment | undefined;
  if (hasFile) {
    const f = file as File;
    if (f.size > MAX_FILE) return fail(422, "Tệp vượt quá 5MB.", { attachment: "Tệp vượt quá 5MB" });
    const ext = (f.name.split(".").pop() || "").toLowerCase();
    const rule = ALLOWED[ext];
    if (!rule) return fail(422, "Định dạng tệp không được hỗ trợ.", { attachment: "Chỉ nhận PDF, ảnh JPG/PNG/WEBP, Excel, Word, CSV" });
    const buf = Buffer.from(await f.arrayBuffer());
    if (rule.magic && !rule.magic.some((m) => m.every((b, i) => buf[i] === b))) {
      return fail(422, "Nội dung tệp không khớp định dạng.", { attachment: "Nội dung tệp không khớp phần mở rộng" });
    }
    const storedName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${ext}`;
    try {
      await fs.mkdir(UPLOAD_DIR, { recursive: true });
      await fs.writeFile(path.join(UPLOAD_DIR, storedName), buf);
    } catch {
      return fail(500, "Không lưu được tệp đính kèm. Vui lòng thử lại.");
    }
    attachment = {
      storedName,
      originalName: f.name.replace(/[^\p{L}\p{N}._\- ]/gu, "_").slice(0, 120),
      size: f.size,
      mime: f.type || rule.mime[0],
    };
  }

  const d = parsed.data;
  const now = new Date().toISOString();
  const rec: QuoteRecord = {
    kind: "quote",
    code: makeCode("BG"),
    createdAt: now,
    status: "moi",
    contact: d.contact,
    delivery: d.delivery,
    items: d.items.map((i) => {
      const prod = i.productId ? productById(i.productId) : undefined;
      // Tên/mã lấy từ catalog nếu là sản phẩm có sẵn (không tin dữ liệu client)
      return prod
        ? { productId: prod.id, sku: prod.sku, name: prod.name, quantity: i.quantity, unit: i.unit }
        : { name: i.name, quantity: i.quantity, unit: i.unit };
    }),
    note: d.note,
    attachment,
    history: [{ at: now, status: "moi" }],
  };

  try {
    const saved = await insert("quote", rec);
    recordSubmission(req);
    return NextResponse.json({ ok: true, code: saved.code, createdAt: saved.createdAt }, { status: 201 });
  } catch (e) {
    console.error("[quotes] save failed", e);
    return fail(500, "Hệ thống chưa lưu được yêu cầu. Vui lòng thử lại hoặc liên hệ trực tiếp.");
  }
}
