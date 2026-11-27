import type { Metadata } from "next";
import { adminEnabled, isAdmin } from "@/lib/admin-auth";
import { list } from "@/lib/store";
import { ORDER_STATUS_LABEL, QUOTE_STATUS_LABEL } from "@/lib/types";
import { formatVnd } from "@/data/catalog";
import { LoginForm } from "./LoginForm";
import { logout, setStatus } from "./actions";

export const metadata: Metadata = { title: "Quản trị", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const CT: Record<string, string> = { "ca-nhan": "Cá nhân", "nha-thau": "Nhà thầu", "doanh-nghiep": "Doanh nghiệp", "dai-ly": "Đại lý" };
const fmt = (s: string) => new Date(s).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });

function StatusForm({ code, current, options }: { code: string; current: string; options: Record<string, string> }) {
  return (
    <form action={setStatus} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="code" value={code} />
      <label className="sr-only" htmlFor={`st-${code}`}>Trạng thái</label>
      <select id={`st-${code}`} name="status" defaultValue={current} className="h-9 rounded-sm border border-line-strong bg-white px-2 text-sm">
        {Object.entries(options).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
      <input name="note" placeholder="Ghi chú nội bộ" className="h-9 w-40 rounded-sm border border-line-strong px-2 text-sm" maxLength={300} />
      <button className="h-9 rounded-sm bg-brand-600 px-3 text-sm font-semibold text-white">Cập nhật</button>
    </form>
  );
}

export default async function AdminPage() {
  if (!adminEnabled()) {
    return <div className="container max-w-xl py-16"><h1 className="text-xl font-bold">Trang quản trị đang tắt</h1><p className="mt-2 text-ink-muted">Đặt biến môi trường <code>ADMIN_PASSWORD</code> (≥ 8 ký tự) và khởi động lại máy chủ để bật.</p></div>;
  }
  if (!(await isAdmin())) return <div className="container py-16"><LoginForm /></div>;
  const [quotes, orders] = await Promise.all([list("quote"), list("order")]);

  return (
    <div className="container space-y-10 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Quản trị yêu cầu</h1>
        <form action={logout}><button className="text-sm font-semibold text-brand-600 hover:underline">Đăng xuất</button></form>
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Yêu cầu báo giá ({quotes.length})</h2>
        <div className="space-y-3">
          {quotes.length === 0 && <p className="text-sm text-ink-muted">Chưa có yêu cầu.</p>}
          {quotes.map((q) => (
            <details key={q.code} className="rounded-md border border-line p-4">
              <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-mono font-bold text-brand-600">{q.code}</span>
                <span className="text-sm">{q.contact.name} · {q.contact.phone}</span>
                <span className="text-sm text-ink-muted">{fmt(q.createdAt)}</span>
                <span className="rounded-sm bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">{QUOTE_STATUS_LABEL[q.status]}</span>
              </summary>
              <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
                <div>
                  <p><strong>Loại KH:</strong> {CT[q.contact.customerType]} {q.contact.company && `· ${q.contact.company}`}</p>
                  {q.contact.email && <p><strong>Email:</strong> {q.contact.email}</p>}
                  <p><strong>Giao tới:</strong> {q.delivery.address}, {q.delivery.province}{q.delivery.expectedDate && ` · cần ${q.delivery.expectedDate}`}</p>
                  {q.note && <p className="mt-2 whitespace-pre-wrap"><strong>Ghi chú:</strong> {q.note}</p>}
                  {q.attachment && <p className="mt-2"><strong>Tệp:</strong> {q.attachment.originalName} ({Math.round(q.attachment.size / 1024)} KB) – lưu tại data/uploads/{q.attachment.storedName}</p>}
                </div>
                <table className="w-full text-left">
                  <thead><tr className="border-b border-line text-ink-muted"><th className="py-1">Vật tư</th><th className="py-1 text-right">SL</th></tr></thead>
                  <tbody>{q.items.map((i, k) => <tr key={k} className="border-b border-line/60"><td className="py-1">{i.name}{i.sku && <span className="ml-1 font-mono text-xs text-ink-muted">{i.sku}</span>}</td><td className="py-1 text-right">{i.quantity} {i.unit}</td></tr>)}</tbody>
                </table>
              </div>
              <div className="mt-4"><StatusForm code={q.code} current={q.status} options={QUOTE_STATUS_LABEL} /></div>
            </details>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Yêu cầu đặt hàng ({orders.length})</h2>
        <div className="space-y-3">
          {orders.length === 0 && <p className="text-sm text-ink-muted">Chưa có đơn.</p>}
          {orders.map((o) => (
            <details key={o.code} className="rounded-md border border-line p-4">
              <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-mono font-bold text-brand-600">{o.code}</span>
                <span className="text-sm">{o.contact.name} · {o.contact.phone}</span>
                <span className="text-sm text-ink-muted">{fmt(o.createdAt)}</span>
                <span className="rounded-sm bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">{ORDER_STATUS_LABEL[o.status]}</span>
              </summary>
              <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
                <div>
                  <p><strong>Giao tới:</strong> {o.delivery.address}, {o.delivery.province}</p>
                  <p><strong>Tạm tính:</strong> {o.subtotal != null ? formatVnd(o.subtotal) : "—"} {o.hasUnpricedItems && "(có hàng chờ báo giá)"}</p>
                  {o.note && <p className="mt-2"><strong>Ghi chú:</strong> {o.note}</p>}
                </div>
                <table className="w-full text-left">
                  <tbody>{o.items.map((i, k) => <tr key={k} className="border-b border-line/60"><td className="py-1">{i.name}</td><td className="py-1 text-right">{i.quantity} {i.unit}</td></tr>)}</tbody>
                </table>
              </div>
              <div className="mt-4"><StatusForm code={o.code} current={o.status} options={ORDER_STATUS_LABEL} /></div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
