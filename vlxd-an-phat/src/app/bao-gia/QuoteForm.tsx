"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { normalize, productById, products, UNITS } from "@/data/catalog";
import { site } from "@/config/site";
import { useStore } from "@/components/StoreProvider";
import { ContactFields, DeliveryFields, emptyContact, emptyDelivery, ErrorBox, Field, focusFirstError, FormCard, Honeypot, SuccessPanel, type Errors } from "@/components/forms";
import { DemoBadge, field } from "@/components/ui";
import { IconPlus, IconSearch, IconTrash, IconUpload } from "@/components/icons";

type State = { s: "idle" } | { s: "sending" } | { s: "ok"; code: string } | { s: "err"; message: string };
const MAX = 5 * 1024 * 1024;

export function QuoteForm() {
  const { quote, ready, addToQuote, updateQuote, removeFromQuote, clearQuote } = useStore();
  const sp = useSearchParams();
  const [contact, setContact] = useState(emptyContact);
  const [delivery, setDelivery] = useState(emptyDelivery);
  const [note, setNote] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ s: "idle" });
  const [pick, setPick] = useState("");
  const startedAt = useRef(Date.now());
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const y = sp.get("yeu-cau");
    if (y) setNote((n) => n || `Cần tìm: ${y.slice(0, 100)}`);
  }, [sp]);

  const suggestions = useMemo(() => {
    const q = normalize(pick);
    if (q.length < 2) return [];
    return products.filter((p) => normalize(`${p.name} ${p.sku}`).includes(q)).slice(0, 6);
  }, [pick]);

  const onFile = (f: File | null) => {
    const e = { ...errors };
    delete e.attachment;
    if (f && f.size > MAX) { e.attachment = "Tệp vượt quá 5MB"; f = null; }
    setErrors(e);
    setFile(f);
    if (!f && fileRef.current) fileRef.current.value = "";
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (state.s === "sending") return;
    setState({ s: "sending" });
    setErrors({});
    const fd = new FormData();
    fd.set("payload", JSON.stringify({
      contact,
      delivery,
      items: quote.map((l) => ({ productId: l.productId, name: l.name, quantity: l.quantity, unit: l.unit })),
      note,
    }));
    fd.set("website", hp);
    fd.set("startedAt", String(startedAt.current));
    if (file) fd.set("attachment", file);
    try {
      const res = await fetch("/api/quotes", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && data.code) {
        clearQuote();
        setState({ s: "ok", code: data.code });
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const errs: Errors = data?.errors ?? {};
      setErrors(errs);
      setState({ s: "err", message: data?.message ?? `Gửi thất bại (mã lỗi ${res.status}). Vui lòng thử lại.` });
      requestAnimationFrame(() => focusFirstError(errs));
    } catch {
      setState({ s: "err", message: "Không kết nối được máy chủ. Kiểm tra mạng và thử lại – thông tin đã nhập vẫn được giữ." });
    }
  }

  if (state.s === "ok") {
    return (
      <SuccessPanel code={state.code} title="Đã tiếp nhận yêu cầu báo giá">
        <p>Yêu cầu đã được lưu vào hệ thống. Bộ phận kinh doanh sẽ liên hệ qua số điện thoại quý khách cung cấp.</p>
        {site.demoMode && <p className="mt-2"><DemoBadge>Bản demo: dữ liệu lưu trên máy chủ chạy thử, chưa có thông báo email/Zalo tới nhân viên</DemoBadge></p>}
      </SuccessPanel>
    );
  }

  const rowErr = (i: number, k: string) => errors[`items.${i}.${k}`];

  return (
    <form onSubmit={submit} noValidate className="relative grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
      <Honeypot value={hp} onChange={setHp} />
      <div className="space-y-6">
        <FormCard step="1" title="Danh sách vật tư" desc="Thêm sản phẩm từ danh mục, nhập vật tư khác, hoặc tải lên bảng khối lượng.">
          <div id="items-section" tabIndex={-1} className="outline-none">
            {!ready ? (
              <p className="text-sm text-ink-muted">Đang tải danh sách…</p>
            ) : quote.length === 0 ? (
              <div className="rounded-md border border-dashed border-line-strong bg-surface-50 p-5 text-center text-sm text-ink-muted">
                Chưa có vật tư. <Link href="/san-pham" className="font-semibold text-brand-600 hover:underline">Chọn từ danh mục sản phẩm</Link> hoặc tìm nhanh bên dưới.
              </div>
            ) : (
              <ul className="divide-y divide-line rounded-md border border-line">
                {quote.map((l, i) => {
                  const prod = l.productId ? productById(l.productId) : undefined;
                  return (
                    <li key={l.key} className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-[1fr_110px_120px_44px] sm:items-start">
                      <div>
                        {prod ? (
                          <>
                            <p className="font-semibold text-ink">{prod.name}</p>
                            <p className="text-xs text-ink-muted"><span className="font-mono">{prod.sku}</span> · {prod.spec}</p>
                          </>
                        ) : (
                          <>
                            <label htmlFor={`n-${l.key}`} className="sr-only">Tên vật tư</label>
                            <input id={`n-${l.key}`} className={field.input} placeholder="Tên vật tư, quy cách" value={l.name} maxLength={150} onChange={(e) => updateQuote(l.key, { name: e.target.value })} aria-invalid={rowErr(i, "name") ? true : undefined} />
                            {rowErr(i, "name") && <p className={field.error}>{rowErr(i, "name")}</p>}
                          </>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:contents">
                        <div>
                          <label htmlFor={`q-${l.key}`} className="mb-1 block text-xs font-medium text-ink-muted sm:sr-only">Số lượng</label>
                          <input id={`q-${l.key}`} type="number" inputMode="decimal" min={0} step="any" className={field.input} value={Number.isFinite(l.quantity) ? l.quantity : ""} onChange={(e) => updateQuote(l.key, { quantity: parseFloat(e.target.value) })} aria-invalid={rowErr(i, "quantity") ? true : undefined} />
                          {rowErr(i, "quantity") && <p className={field.error}>{rowErr(i, "quantity")}</p>}
                        </div>
                        <div>
                          <label htmlFor={`u-${l.key}`} className="mb-1 block text-xs font-medium text-ink-muted sm:sr-only">Đơn vị</label>
                          <select id={`u-${l.key}`} className={field.input} value={l.unit} onChange={(e) => updateQuote(l.key, { unit: e.target.value })}>
                            {(UNITS as readonly string[]).includes(l.unit) ? null : <option value={l.unit}>{l.unit}</option>}
                            {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                          </select>
                        </div>
                      </div>
                      <button type="button" onClick={() => removeFromQuote(l.key)} className="grid h-11 w-11 place-items-center justify-self-end rounded-md text-ink-muted hover:bg-danger-50 hover:text-danger-600" aria-label={`Xóa ${l.name || "dòng"}`}>
                        <IconTrash size={18} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            {errors.items && <p className={field.error} role="alert">{errors.items}</p>}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div className="relative">
              <label htmlFor="pick" className="sr-only">Tìm nhanh sản phẩm để thêm</label>
              <input id="pick" className={`${field.input} pl-10`} placeholder="Tìm nhanh sản phẩm để thêm…" value={pick} onChange={(e) => setPick(e.target.value)} autoComplete="off" />
              <IconSearch size={18} className="pointer-events-none absolute left-3 top-3 text-ink-muted" />
              {suggestions.length > 0 && (
                <ul className="absolute inset-x-0 top-12 z-10 overflow-hidden rounded-md border border-line bg-white shadow-card" role="listbox">
                  {suggestions.map((p) => (
                    <li key={p.id}>
                      <button type="button" className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm hover:bg-brand-50" onClick={() => { addToQuote({ productId: p.id, name: p.name, quantity: p.minOrder ?? 1, unit: p.unit }); setPick(""); }}>
                        <span><span className="font-medium text-ink">{p.name}</span><span className="block font-mono text-xs text-ink-muted">{p.sku}</span></span>
                        <IconPlus size={16} className="text-brand-600" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button type="button" onClick={() => addToQuote({ name: "", quantity: 1, unit: "cái" })} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-line-strong px-4 text-sm font-semibold text-ink hover:border-brand-600">
              <IconPlus size={16} /> Vật tư khác
            </button>
          </div>

          <div className="mt-5">
            <Field id="q-file" label="Tải lên danh sách vật tư (tuỳ chọn)" error={errors.attachment} hint="PDF, ảnh JPG/PNG/WEBP, Excel, Word, CSV – tối đa 5MB">
              <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-md border border-dashed border-line-strong bg-surface-50 px-4 py-3 text-sm hover:border-brand-600">
                <IconUpload size={20} className="text-brand-600" />
                <span className="min-w-0 flex-1 truncate">{file ? `${file.name} (${(file.size / 1024).toFixed(0)} KB)` : "Chọn tệp bảng khối lượng / ảnh chụp danh sách"}</span>
                <input ref={fileRef} id="q-file" type="file" className="sr-only" accept=".pdf,.jpg,.jpeg,.png,.webp,.xlsx,.xls,.csv,.docx" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
              </label>
            </Field>
            {file && <button type="button" onClick={() => onFile(null)} className="mt-1 text-sm font-medium text-danger-600 hover:underline">Bỏ tệp</button>}
          </div>
        </FormCard>

        <FormCard step="2" title="Địa điểm giao hàng"><DeliveryFields value={delivery} onChange={setDelivery} errors={errors} /></FormCard>
        <FormCard step="3" title="Thông tin liên hệ"><ContactFields value={contact} onChange={setContact} errors={errors} /></FormCard>
        <FormCard step="4" title="Ghi chú / yêu cầu đặc biệt">
          <Field id="q-note" label="Ghi chú" error={errors.note}>
            <textarea id="q-note" rows={4} maxLength={2000} className={field.textarea} placeholder="VD: cần giao làm 2 đợt, xe tải nhỏ vào hẻm 3m, cần hóa đơn VAT…" value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
        </FormCard>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-[140px]">
        <div className="rounded-lg border border-line bg-white p-5">
          <h2 className="font-semibold text-ink">Tóm tắt yêu cầu</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-ink-muted">Số dòng vật tư</dt><dd className="font-semibold">{ready ? quote.length : "…"}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">Tệp đính kèm</dt><dd className="font-semibold">{file ? "Có" : "Không"}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-ink-muted">Giao tới</dt><dd className="text-right font-semibold">{delivery.province || "—"}</dd></div>
          </dl>
          {state.s === "err" && <div className="mt-4"><ErrorBox message={state.message} /></div>}
          <button type="submit" disabled={state.s === "sending"} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent-500 px-5 text-sm font-bold text-ink hover:bg-accent-600 disabled:opacity-60">
            {state.s === "sending" ? "Đang gửi…" : "Gửi yêu cầu báo giá"}
          </button>
          <p className="mt-3 text-xs leading-5 text-ink-muted">Bằng việc gửi, quý khách đồng ý để chúng tôi dùng thông tin liên hệ nhằm phản hồi báo giá theo <Link href="/chinh-sach#bao-mat" className="underline">chính sách bảo mật</Link>.</p>
        </div>
        {site.demoMode && <div className="rounded-md bg-warn-50 p-4 text-xs leading-5 text-warn-700"><strong>Chế độ demo:</strong> yêu cầu được lưu thật trên máy chủ chạy thử (tệp JSON). Chưa kết nối email/Zalo/CRM để thông báo nhân viên.</div>}
      </aside>
    </form>
  );
}
