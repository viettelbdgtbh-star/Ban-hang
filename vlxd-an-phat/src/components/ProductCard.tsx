"use client";

import Link from "next/link";
import { categoryBySlug, formatVnd, type Product } from "@/data/catalog";
import { CategoryArt } from "./CategoryArt";
import { useStore } from "./StoreProvider";
import { IconCart, IconQuote } from "./icons";

export function PriceTag({ price, unit }: { price: number | null; unit: string }) {
  return price != null ? (
    <p className="text-lg font-bold text-brand-600">{formatVnd(price)}<span className="text-sm font-medium text-ink-muted"> / {unit}</span></p>
  ) : (
    <p className="inline-flex rounded-sm bg-accent-50 px-2 py-1 text-[13px] font-semibold text-ink">Liên hệ báo giá</p>
  );
}

export function useProductActions(p: Product) {
  const { addToCart, addToQuote, showToast } = useStore();
  return {
    addCart: (qty = 1) => { addToCart(p.id, qty); showToast(`Đã thêm “${p.name}” vào giỏ hàng`); },
    addQuote: (qty = p.minOrder ?? 1) => { addToQuote({ productId: p.id, name: p.name, quantity: qty, unit: p.unit }); showToast(`Đã thêm “${p.name}” vào danh sách báo giá`); },
  };
}

export function ProductCard({ p }: { p: Product }) {
  const { addCart, addQuote } = useProductActions(p);
  const cat = categoryBySlug(p.category);
  return (
    <article data-fw={Number(p.id) - 1} className="fx-card group flex flex-col overflow-hidden rounded-md border border-line bg-white">
      <Link href={`/san-pham/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-surface-50" tabIndex={-1} aria-hidden>
        <CategoryArt slug={p.category} className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" />
        {p.sample && <span className="absolute left-2 top-2 rounded-sm bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-warn-700">Minh họa</span>}
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-xs font-medium text-ink-muted">{cat?.short} · <span className="font-mono">{p.sku}</span></p>
        <h3 className="mt-1 line-clamp-2 min-h-[44px] text-[15px] font-semibold leading-[22px] text-ink">
          <Link href={`/san-pham/${p.slug}`} className="hover:text-brand-600">{p.name}</Link>
        </h3>
        <p className="mt-1 text-[13px] text-ink-muted">{p.spec} · ĐVT: {p.unit}</p>
        <p className="mt-0.5 text-[13px] text-ink-muted">Thương hiệu: {p.brand ?? "Đang cập nhật"}</p>
        <div className="mt-3"><PriceTag price={p.price} unit={p.unit} /></div>
        <div className="mt-auto grid grid-cols-2 gap-1.5 pt-4 sm:gap-2">
          <button type="button" onClick={() => addQuote()} className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-line-strong px-1 text-[13px] font-semibold text-ink hover:border-brand-600 hover:text-brand-600" aria-label={`Yêu cầu báo giá ${p.name}`}>
            <IconQuote size={16} className="hidden sm:block" /> Báo giá
          </button>
          <button type="button" onClick={() => addCart()} className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-brand-600 px-1 text-[13px] font-semibold text-white hover:bg-brand-700 fx-btn" aria-label={`Thêm ${p.name} vào giỏ`}>
            <IconCart size={16} className="hidden sm:block" /> Thêm giỏ
          </button>
        </div>
      </div>
    </article>
  );
}
