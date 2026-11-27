"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { PROVINCES } from "@/lib/validation";
import { field } from "./ui";
import { IconAlert, IconCheck } from "./icons";

export type Contact = { name: string; phone: string; email: string; company: string; customerType: string };
export type Delivery = { province: string; address: string; expectedDate: string };
export const emptyContact: Contact = { name: "", phone: "", email: "", company: "", customerType: "" };
export const emptyDelivery: Delivery = { province: "", address: "", expectedDate: "" };
export type Errors = Record<string, string>;

export function Field({ id, label, error, required, hint, children }: { id: string; label: string; error?: string; required?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={field.label}>
        {label} {required && <span className="text-danger-600" aria-hidden>*</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs text-ink-muted">{hint}</p>}
      {error && <p id={`${id}-err`} className={field.error} role="alert">{error}</p>}
    </div>
  );
}

const aria = (id: string, err?: string) => ({ id, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined });

export function ContactFields({ value, onChange, errors }: { value: Contact; onChange: (v: Contact) => void; errors: Errors }) {
  const set = (k: keyof Contact) => (e: { target: { value: string } }) => onChange({ ...value, [k]: e.target.value });
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id="c-name" label="Họ và tên" required error={errors["contact.name"]}>
        <input {...aria("c-name", errors["contact.name"])} className={field.input} value={value.name} onChange={set("name")} autoComplete="name" maxLength={80} />
      </Field>
      <Field id="c-phone" label="Số điện thoại" required error={errors["contact.phone"]} hint="Dùng để liên hệ báo giá và tra cứu yêu cầu">
        <input {...aria("c-phone", errors["contact.phone"])} className={field.input} value={value.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="09xx xxx xxx" maxLength={16} />
      </Field>
      <Field id="c-email" label="Email" error={errors["contact.email"]}>
        <input {...aria("c-email", errors["contact.email"])} className={field.input} value={value.email} onChange={set("email")} type="email" autoComplete="email" maxLength={120} />
      </Field>
      <Field id="c-type" label="Quý khách là" required error={errors["contact.customerType"]}>
        <select {...aria("c-type", errors["contact.customerType"])} className={field.input} value={value.customerType} onChange={set("customerType")}>
          <option value="">— Chọn —</option>
          <option value="ca-nhan">Khách hàng cá nhân</option>
          <option value="nha-thau">Nhà thầu</option>
          <option value="doanh-nghiep">Doanh nghiệp / Chủ đầu tư</option>
          <option value="dai-ly">Đại lý</option>
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field id="c-company" label="Công ty / Công trình" error={errors["contact.company"]}>
          <input {...aria("c-company", errors["contact.company"])} className={field.input} value={value.company} onChange={set("company")} autoComplete="organization" maxLength={120} />
        </Field>
      </div>
    </div>
  );
}

export function DeliveryFields({ value, onChange, errors }: { value: Delivery; onChange: (v: Delivery) => void; errors: Errors }) {
  const set = (k: keyof Delivery) => (e: { target: { value: string } }) => onChange({ ...value, [k]: e.target.value });
  const today = new Date().toISOString().slice(0, 10);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id="d-province" label="Tỉnh / Thành phố" required error={errors["delivery.province"]}>
        <select {...aria("d-province", errors["delivery.province"])} className={field.input} value={value.province} onChange={set("province")}>
          <option value="">— Chọn tỉnh/thành —</option>
          {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </Field>
      <Field id="d-date" label="Ngày cần hàng (dự kiến)" error={errors["delivery.expectedDate"]}>
        <input {...aria("d-date", errors["delivery.expectedDate"])} className={field.input} type="date" min={today} value={value.expectedDate} onChange={set("expectedDate")} />
      </Field>
      <div className="sm:col-span-2">
        <Field id="d-address" label="Địa chỉ giao hàng / công trình" required error={errors["delivery.address"]} hint="Số nhà, đường, phường/xã – giúp tính phí vận chuyển chính xác">
          <input {...aria("d-address", errors["delivery.address"])} className={field.input} value={value.address} onChange={set("address")} autoComplete="street-address" maxLength={250} />
        </Field>
      </div>
    </div>
  );
}

/** Trường bẫy bot – ẩn với người dùng và trình đọc màn hình */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Website<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} name="website" /></label>
    </div>
  );
}

export function FormCard({ step, title, desc, children }: { step?: string; title: string; desc?: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-line bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        {step && <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-brand-600 text-sm font-bold text-white">{step}</span>}
        <div>
          <h2 className="text-lg font-semibold text-ink">{title}</h2>
          {desc && <p className="mt-0.5 text-sm text-ink-muted">{desc}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <div role="alert" className="flex gap-3 rounded-md border border-danger-600/30 bg-danger-50 p-4 text-sm text-danger-600">
      <IconAlert size={20} className="shrink-0" /><p className="font-medium">{message}</p>
    </div>
  );
}

export function SuccessPanel({ code, title, children }: { code: string; title: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-success-600/30 bg-white p-6 text-center sm:p-10" role="status">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success-50 text-success-600"><IconCheck size={28} /></span>
      <h2 className="mt-4 text-2xl font-bold text-ink">{title}</h2>
      <p className="mt-2 text-ink-muted">Mã yêu cầu của quý khách</p>
      <p className="mt-1 select-all font-mono text-3xl font-bold tracking-wider text-brand-600" data-testid="request-code">{code}</p>
      <div className="mt-4 text-sm leading-6 text-ink-muted">{children}</div>
      <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
        <Link href={`/tra-cuu?ma=${code}`} className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-600 px-5 text-sm font-semibold text-white">Tra cứu trạng thái</Link>
        <Link href="/san-pham" className="inline-flex min-h-11 items-center justify-center rounded-md border border-line-strong px-5 text-sm font-semibold">Tiếp tục xem sản phẩm</Link>
      </div>
    </div>
  );
}

export function focusFirstError(errors: Errors) {
  const map: Record<string, string> = {
    "contact.name": "c-name", "contact.phone": "c-phone", "contact.email": "c-email", "contact.customerType": "c-type", "contact.company": "c-company",
    "delivery.province": "d-province", "delivery.address": "d-address", "delivery.expectedDate": "d-date",
  };
  for (const k of Object.keys(errors)) {
    const id = map[k] ?? (k.startsWith("items") ? "items-section" : k === "agree" ? "agree" : k === "attachment" ? "q-file" : null);
    const el = id && document.getElementById(id);
    if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
  }
}
