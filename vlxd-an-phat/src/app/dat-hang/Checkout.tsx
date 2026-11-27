"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { formatVnd, productById } from "@/data/catalog";
import { site } from "@/config/site";
import { useStore } from "@/components/StoreProvider";
import { Stepper } from "@/components/Stepper";
import { ContactFields, DeliveryFields, emptyContact, emptyDelivery, ErrorBox, Field, focusFirstError, FormCard, Honeypot, SuccessPanel, type Errors } from "@/components/forms";
import { DemoBadge, btn, field } from "@/components/ui";
import { contactSchema, deliverySchema, fieldErrors } from "@/lib/validation";
import { z } from "zod";

type State = { s: "idle" } | { s: "sending" } | { s: "ok"; code: string; unpriced: boolean } | { s: "err"; message: string };
const CUSTOMER: Record<string, string> = { "ca-nhan": "Cá nhân", "nha-thau": "Nhà thầu", "doanh-nghiep": "Doanh nghiệp / CĐT", "dai-ly": "Đại lý" };

export function Checkout() {
  const { cart, ready, clearCart } = useStore();
  const [step, setStep] = useState<1 | 2>(1);
  const [contact, setContact] = useState(emptyContact);
  const [delivery, setDelivery] = useState(emptyDelivery);
  const [note, setNote] = useState("");
  const [agree, setAgree] = useState(false);
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ s: "idle" });
  const startedAt = useRef(Date.now());

  if (state.s === "ok") {
    return (
      <SuccessPanel code={state.code} title={state.unpriced ? "Đã tiếp nhận yêu cầu đặt hàng – chờ báo giá" : "Đã tiếp nhận yêu cầu đặt hàng"}>
        <p>
          Đơn đã được lưu. {state.unpriced ? "Do có sản phẩm chưa có giá, chúng tôi sẽ gửi báo giá để quý khách xác nhận trước khi chốt đơn." : "Chúng tôi sẽ liên hệ xác nhận phí vận chuyển và lịch giao."}
          {" "}Chưa phát sinh thanh toán.
        </p>
        {site.demoMode && <p className="mt-2"><DemoBadge>Bản demo – chưa có thanh toán, kho vận hay thông báo tự động</DemoBadge></p>}
      </SuccessPanel>
    );
  }
  if (!ready) return <p className="text-ink-muted">Đang tải…</p>;
  const lines = cart.map((l) => ({ ...l, p: productById(l.productId) })).filter((l) => l.p);
  if (!lines.length) {
    return (
      <div className="mx-auto max-w-lg rounded-lg border border-dashed border-line-strong bg-surface-50 p-8 text-center">
        <p className="text-lg font-semibold">Giỏ hàng trống</p>
        <Link href="/san-pham" className={`${btn.primary} mt-5`}>Chọn sản phẩm</Link>
      </div>
    );
  }
  const unpriced = lines.some((l) => l.p!.price == null);
  const subtotal = lines.reduce((s, l) => s + (l.p!.price ?? 0) * l.quantity, 0);

  const toReview = (e: React.FormEvent) => {
    e.preventDefault();
    const r = z.object({ contact: contactSchema, delivery: deliverySchema }).safeParse({ contact, delivery });
    if (!r.success) {
      const errs = fieldErrors(r.error);
      setErrors(errs);
      requestAnimationFrame(() => focusFirstError(errs));
      return;
    }
    setErrors({});
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  async function submit() {
    if (state.s === "sending") return;
    if (!agree) { setErrors({ agree: "Vui lòng xác nhận điều khoản" }); return; }
    setState({ s: "sending" });
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, delivery, note, agree, items: lines.map((l) => ({ productId: l.productId, quantity: l.quantity })), website: hp, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && data.code) {
        clearCart();
        setState({ s: "ok", code: data.code, unpriced: !!data.hasUnpricedItems });
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const errs: Errors = data?.errors ?? {};
      setErrors(errs);
      if (Object.keys(errs).some((k) => k.startsWith("contact") || k.startsWith("delivery"))) setStep(1);
      setState({ s: "err", message: data?.message ?? `Gửi thất bại (mã lỗi ${res.status}).` });
    } catch {
      setState({ s: "err", message: "Không kết nối được máy chủ. Vui lòng thử lại." });
    }
  }

  const Summary = (
    <aside className="rounded-lg border border-line bg-white p-5 lg:sticky lg:top-[140px]">
      <h2 className="font-semibold">Đơn hàng ({lines.length} mặt hàng)</h2>
      <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto text-sm">
        {lines.map(({ p, quantity }) => (
          <li key={p!.id} className="flex justify-between gap-3"><span className="text-ink-muted">{p!.name} × {quantity} {p!.unit}</span><span className="shrink-0 font-medium">{p!.price != null ? formatVnd(p!.price * quantity) : "Báo giá"}</span></li>
        ))}
      </ul>
      <div className="mt-4 border-t border-line pt-3 text-sm">
        <div className="flex justify-between"><span className="text-ink-muted">Tạm tính (hàng có giá)</span><strong>{subtotal > 0 ? formatVnd(subtotal) : "—"}</strong></div>
        <div className="mt-1 flex justify-between"><span className="text-ink-muted">Vận chuyển</span><strong>Báo khi xác nhận</strong></div>
        <div className="mt-1 flex justify-between"><span className="text-ink-muted">Thanh toán</span><strong>Sau khi xác nhận</strong></div>
      </div>
      {unpriced && <p className="mt-3 rounded-md bg-accent-50 p-3 text-xs leading-5">Đơn có sản phẩm chưa có giá → chuyển sang <strong>xác nhận báo giá</strong> trước khi chốt.</p>}
    </aside>
  );

  return (
    <>
      <Stepper current={step} />
      <Honeypot value={hp} onChange={setHp} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
        {step === 1 ? (
          <form onSubmit={toReview} noValidate className="space-y-6">
            <FormCard title="Thông tin người nhận"><ContactFields value={contact} onChange={setContact} errors={errors} /></FormCard>
            <FormCard title="Địa chỉ giao hàng"><DeliveryFields value={delivery} onChange={setDelivery} errors={errors} /></FormCard>
            <FormCard title="Ghi chú">
              <textarea rows={3} maxLength={2000} aria-label="Ghi chú đơn hàng" className={field.textarea} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Yêu cầu xuất hóa đơn, khung giờ nhận hàng…" />
            </FormCard>
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <Link href="/gio-hang" className={btn.outline}>← Quay lại giỏ hàng</Link>
              <button type="submit" className={btn.primary}>Tiếp tục – Xác nhận</button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <FormCard title="Kiểm tra thông tin">
              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div><dt className="text-ink-muted">Người nhận</dt><dd className="font-semibold">{contact.name} · {contact.phone}</dd><dd className="text-ink-muted">{CUSTOMER[contact.customerType]}{contact.company && ` · ${contact.company}`}</dd></div>
                <div><dt className="text-ink-muted">Giao tới</dt><dd className="font-semibold">{delivery.address}, {delivery.province}</dd>{delivery.expectedDate && <dd className="text-ink-muted">Cần hàng: {new Date(delivery.expectedDate).toLocaleDateString("vi-VN")}</dd>}</div>
                {note && <div className="sm:col-span-2"><dt className="text-ink-muted">Ghi chú</dt><dd>{note}</dd></div>}
              </dl>
              <button type="button" onClick={() => setStep(1)} className="mt-4 text-sm font-semibold text-brand-600 hover:underline">Sửa thông tin</button>
            </FormCard>
            <div className="rounded-lg border border-line bg-white p-5">
              <Field id="agree" label="Xác nhận" error={errors.agree}>
                <label className="flex items-start gap-3 text-sm leading-6">
                  <input id="agree" type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-5 w-5 accent-brand-600" />
                  <span>Tôi hiểu đây là <strong>yêu cầu đặt hàng</strong>; giá, phí vận chuyển và lịch giao sẽ được xác nhận trước khi chốt đơn. Tôi đồng ý với <Link href="/chinh-sach#dieu-khoan" className="underline">điều khoản</Link> và <Link href="/chinh-sach#bao-mat" className="underline">chính sách bảo mật</Link>.</span>
                </label>
              </Field>
              {state.s === "err" && <div className="mt-4"><ErrorBox message={state.message} /></div>}
              <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                <button type="button" onClick={() => setStep(1)} className={btn.outline}>← Quay lại</button>
                <button type="button" onClick={submit} disabled={state.s === "sending"} className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent-500 px-6 text-sm font-bold text-ink hover:bg-accent-600 disabled:opacity-60">
                  {state.s === "sending" ? "Đang gửi…" : unpriced ? "Gửi yêu cầu – chờ báo giá" : "Gửi yêu cầu đặt hàng"}
                </button>
              </div>
            </div>
          </div>
        )}
        {Summary}
      </div>
    </>
  );
}
