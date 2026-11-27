"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ErrorBox, Field } from "@/components/forms";
import { btn, field } from "@/components/ui";

type Result = { kind: "quote" | "order"; code: string; createdAt: string; statusLabel: string; itemCount: number; history: { at: string; label: string }[] };

export function Lookup() {
  const sp = useSearchParams();
  const [code, setCode] = useState(sp.get("ma") ?? "");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [res, setRes] = useState<Result | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr(null); setRes(null);
    try {
      const r = await fetch("/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, phone }) });
      const d = await r.json().catch(() => null);
      if (r.ok && d?.ok) setRes(d); else setErr(d?.message ?? "Tra cứu thất bại.");
    } catch {
      setErr("Không kết nối được máy chủ.");
    } finally { setBusy(false); }
  }

  const fmt = (s: string) => new Date(s).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });

  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <form onSubmit={submit} className="grid gap-4 rounded-lg border border-line bg-white p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-6">
        <Field id="l-code" label="Mã yêu cầu"><input id="l-code" className={`${field.input} font-mono uppercase`} value={code} onChange={(e) => setCode(e.target.value)} placeholder="BG-261127-XXXX" required /></Field>
        <Field id="l-phone" label="Số điện thoại"><input id="l-phone" className={field.input} type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required /></Field>
        <button className={btn.primary} disabled={busy}>{busy ? "Đang tra…" : "Tra cứu"}</button>
      </form>
      {err && <ErrorBox message={err} />}
      {res && (
        <section className="rounded-lg border border-line bg-white p-5 sm:p-6" aria-live="polite">
          <p className="text-sm text-ink-muted">{res.kind === "quote" ? "Yêu cầu báo giá" : "Yêu cầu đặt hàng"} · {res.itemCount} dòng vật tư</p>
          <p className="mt-1 font-mono text-2xl font-bold text-brand-600">{res.code}</p>
          <p className="mt-3 inline-flex rounded-sm bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700">{res.statusLabel}</p>
          <ol className="mt-5 space-y-3 border-l-2 border-line pl-4 text-sm">
            {res.history.map((h, i) => <li key={i}><span className="font-medium text-ink">{h.label}</span><span className="block text-xs text-ink-muted">{fmt(h.at)}</span></li>)}
          </ol>
        </section>
      )}
    </div>
  );
}
