import "server-only";
import crypto from "crypto";
import { cookies } from "next/headers";

/**
 * Xác thực quản trị tối giản bằng mật khẩu trong biến môi trường ADMIN_PASSWORD.
 * Không đặt ADMIN_PASSWORD → trang quản trị bị khóa hoàn toàn.
 * Production: thay bằng hệ thống tài khoản thật (NextAuth/Auth.js, SSO…).
 */
export const ADMIN_COOKIE = "ap_admin";

function sign(v: string) {
  const secret = process.env.ADMIN_PASSWORD || "";
  return crypto.createHmac("sha256", secret).update(v).digest("hex");
}

export function adminEnabled() {
  return (process.env.ADMIN_PASSWORD || "").length >= 8;
}

export function checkPassword(pw: string) {
  const a = Buffer.from(sign(pw));
  const b = Buffer.from(sign(process.env.ADMIN_PASSWORD || ""));
  return adminEnabled() && a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function makeSessionToken() {
  const exp = Date.now() + 8 * 3600 * 1000;
  return `${exp}.${sign(`session:${exp}`)}`;
}

export async function isAdmin() {
  if (!adminEnabled()) return false;
  const jar = await cookies();
  const tok = jar.get(ADMIN_COOKIE)?.value;
  if (!tok) return false;
  const [exp, sig] = tok.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expect = sign(`session:${exp}`);
  return expect.length === sig.length && crypto.timingSafeEqual(Buffer.from(expect), Buffer.from(sig));
}
