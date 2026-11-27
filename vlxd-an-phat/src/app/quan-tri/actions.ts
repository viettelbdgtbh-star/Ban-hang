"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ADMIN_COOKIE, checkPassword, isAdmin, makeSessionToken } from "@/lib/admin-auth";
import { updateStatus } from "@/lib/store";
import { ORDER_STATUS_LABEL, QUOTE_STATUS_LABEL } from "@/lib/types";

export async function login(_: unknown, fd: FormData) {
  await new Promise((r) => setTimeout(r, 400)); // làm chậm dò mật khẩu
  if (!checkPassword(String(fd.get("password") ?? ""))) return { error: "Mật khẩu không đúng." };
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, makeSessionToken(), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/quan-tri", maxAge: 8 * 3600 });
  redirect("/quan-tri");
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/quan-tri" });
  redirect("/quan-tri");
}

export async function setStatus(fd: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const code = String(fd.get("code") ?? "");
  const status = String(fd.get("status") ?? "");
  const valid = code.startsWith("BG-") ? status in QUOTE_STATUS_LABEL : status in ORDER_STATUS_LABEL;
  if (!valid) throw new Error("Trạng thái không hợp lệ");
  await updateStatus(code, status, String(fd.get("note") ?? "").slice(0, 300) || undefined);
  revalidatePath("/quan-tri");
}
