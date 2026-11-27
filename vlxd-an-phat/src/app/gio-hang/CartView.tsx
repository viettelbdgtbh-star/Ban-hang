"use client";

import Link from "next/link";
import { formatVnd, productById } from "@/data/catalog";
import { useStore } from "@/components/StoreProvider";
import { CategoryArt } from "@/components/CategoryArt";
import { Stepper } from "@/components/Stepper";
import { IconInfo, IconMinus, IconPlus, IconTrash } from "@/components/icons";
import { btn } from "@/components/ui";

export function CartView() {
  const { cart, ready, setCartQty, removeFromCart, addToQuote, showToast } = useStore();
  if (!ready) return <p className="text-ink-muted">Đang tải giỏ hàng…</p>;
  const lines = cart.map((l) => ({ ...l, p: productById(l.productId) })).filter((l) => l.p);
  if (!lines.length) {
    return (
      <div className="mx-auto max-w-lg rounded-lg border border-dashed border-line-strong bg-surface-50 p-8 text-center">
        <p className="text-lg font-semibold text-ink">Giỏ hàng đang trống</p>
        <p className="mt-2 text-sm text-ink-muted">Chọn sản phẩm từ danh mục để bắt đầu.</p>
        <Link href="/san-pham" className={`${btn.primary} mt-5`}>Xem sản phẩm</Link>
      </div>
    );
  }
  const unpriced = lines.filter((l) => l.p!.price == null).length;
  const subtotal = lines.reduce((s, l) => s + (l.p!.price ?? 0) * l.quantity, 0);

  return (
    <>
      <Stepper current={0} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
        <ul className="divide-y divide-line rounded-lg border border-line bg-white">
          {lines.map(({ p, quantity }) => (
            <li key={p!.id} className="grid grid-cols-[72px_1fr] gap-4 p-4 sm:grid-cols-[88px_1fr_auto]">
              <CategoryArt slug={p!.category} className="aspect-square w-full rounded-md" />
              <div className="min-w-0">
                <Link href={`/san-pham/${p!.slug}`} className="font-semibold text-ink hover:text-brand-600">{p!.name}</Link>
                <p className="text-xs text-ink-muted"><span className="font-mono">{p!.sku}</span> · {p!.spec}</p>
                <p className="mt-1 text-sm">{p!.price != null ? <span className="font-semibold text-brand-600">{formatVnd(p!.price)} / {p!.unit}</span> : <span className="rounded-sm bg-accent-50 px-1.5 py-0.5 text-xs font-semibold">Liên hệ báo giá</span>}</p>
              </div>
              <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end">
                <div className="flex h-11 items-stretch overflow-hidden rounded-sm border border-line-strong">
                  <button type="button" className="grid w-10 place-items-center" onClick={() => setCartQty(p!.id, quantity - 1)} aria-label="Giảm"><IconMinus size={16} /></button>
                  <label htmlFor={`cq-${p!.id}`} className="sr-only">Số lượng {p!.name}</label>
                  <input id={`cq-${p!.id}`} type="number" inputMode="decimal" min={1} className="w-16 border-x border-line text-center text-base font-semibold" value={quantity} onChange={(e) => { const v = parseFloat(e.target.value); if (Number.isFinite(v)) setCartQty(p!.id, v); }} />
                  <button type="button" className="grid w-10 place-items-center" onClick={() => setCartQty(p!.id, quantity + 1)} aria-label="Tăng"><IconPlus size={16} /></button>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <span className="text-ink-muted">{p!.unit}</span>
                  <button type="button" onClick={() => removeFromCart(p!.id)} className="grid h-11 w-11 place-items-center rounded-md text-ink-muted hover:bg-danger-50 hover:text-danger-600" aria-label={`Xóa ${p!.name}`}><IconTrash size={18} /></button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <aside className="space-y-4 lg:sticky lg:top-[140px]">
          <div className="rounded-lg border border-line bg-white p-5">
            <h2 className="font-semibold text-ink">Tạm tính</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-ink-muted">Số mặt hàng</dt><dd className="font-semibold">{lines.length}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-muted">Hàng có giá</dt><dd className="font-semibold">{subtotal > 0 ? formatVnd(subtotal) : "—"}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-muted">Hàng chờ báo giá</dt><dd className="font-semibold">{unpriced}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-muted">Phí vận chuyển</dt><dd className="font-semibold">Báo khi xác nhận</dd></div>
            </dl>
            {unpriced > 0 && (
              <p className="mt-4 flex gap-2 rounded-md bg-accent-50 p-3 text-xs leading-5 text-ink"><IconInfo size={16} className="shrink-0" />Có {unpriced} sản phẩm chưa có giá. Đơn sẽ chuyển sang bước <strong>xác nhận báo giá</strong> trước khi chốt.</p>
            )}
            <Link href="/dat-hang" className={`${btn.primary} mt-5 w-full`}>Tiếp tục – Thông tin giao hàng</Link>
            <button
              type="button"
              className={`${btn.outline} mt-2 w-full`}
              onClick={() => { lines.forEach(({ p, quantity }) => addToQuote({ productId: p!.id, name: p!.name, quantity, unit: p!.unit })); showToast("Đã chuyển giỏ hàng sang danh sách báo giá"); }}
            >
              Chuyển sang yêu cầu báo giá
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
