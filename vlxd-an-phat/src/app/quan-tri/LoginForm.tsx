"use client";

import { useActionState } from "react";
import { login } from "./actions";
import { btn, field } from "@/components/ui";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, null as null | { error: string });
  return (
    <form action={action} className="mx-auto max-w-sm space-y-4 rounded-lg border border-line p-6">
      <h1 className="text-xl font-bold">Đăng nhập quản trị</h1>
      <div>
        <label htmlFor="pw" className={field.label}>Mật khẩu</label>
        <input id="pw" name="password" type="password" required className={field.input} autoComplete="current-password" />
      </div>
      {state?.error && <p className={field.error} role="alert">{state.error}</p>}
      <button className={`${btn.primary} w-full`} disabled={pending}>{pending ? "Đang kiểm tra…" : "Đăng nhập"}</button>
    </form>
  );
}
