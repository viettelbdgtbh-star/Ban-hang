import "server-only";

/**
 * Chống spam form (mức cơ bản, trong bộ nhớ tiến trình):
 * 1) Honeypot: trường ẩn "website" phải rỗng.
 * 2) Thời gian điền form tối thiểu 3 giây (bot thường gửi tức thì).
 * 3) Giới hạn tần suất: tối đa 5 yêu cầu đã lưu / 10 phút / IP.
 * Production nhiều máy chủ: chuyển rate-limit sang Redis và cân nhắc CAPTCHA (Cloudflare Turnstile).
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "local").trim();
}

export function checkSpam(req: Request, honeypot: unknown, startedAt: unknown): { ok: true } | { ok: false; status: number; message: string } {
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { ok: false, status: 400, message: "Yêu cầu không hợp lệ." };
  }
  const t = Number(startedAt);
  if (!Number.isFinite(t) || Date.now() - t < 3000) {
    return { ok: false, status: 400, message: "Vui lòng kiểm tra lại thông tin trước khi gửi." };
  }
  const ip = clientIp(req);
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((x) => now - x < WINDOW_MS);
  if (arr.length >= MAX_HITS) {
    hits.set(ip, arr);
    return { ok: false, status: 429, message: "Quý khách gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút." };
  }
  hits.set(ip, arr);
  return { ok: true };
}

/** Chỉ ghi nhận lượt khi yêu cầu được LƯU thành công – người dùng sửa lỗi nhập nhiều lần không bị khóa */
export function recordSubmission(req: Request) {
  const ip = clientIp(req);
  const arr = hits.get(ip) ?? [];
  arr.push(Date.now());
  hits.set(ip, arr);
}

/** Giới hạn riêng cho tra cứu để chống dò mã */
const lookups = new Map<string, number[]>();
export function checkLookupRate(req: Request) {
  const ip = clientIp(req);
  const now = Date.now();
  const arr = (lookups.get(ip) ?? []).filter((x) => now - x < 60_000);
  if (arr.length >= 15) return false;
  arr.push(now);
  lookups.set(ip, arr);
  return true;
}

/** Chặn body quá lớn trước khi parse (chống cạn bộ nhớ) */
export function tooLarge(req: Request, maxBytes: number) {
  const len = Number(req.headers.get("content-length") || "0");
  return !Number.isFinite(len) || len > maxBytes;
}
