"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/catalog";
import { PriceTag, useProductActions } from "@/components/ProductCard";
import { IconCart, IconMinus, IconPlus, IconQuote } from "@/components/icons";

export function ProductBuyBox({ product: p }: { product: Product }) {
  const [qty, setQty] = useState<number>(p.minOrder ?? 1);
  const { addCart, addQuote } = useProductActions(p);
  const valid = Number.isFinite(qty) && qty > 0;
  return (
    <div className="mt-6 rounded-lg border border-line bg-surface-50 p-5">
      <PriceTag price={p.price} unit={p.unit} />
      {p.price == null && <p className="mt-2 text-sm text-ink-muted">Giá phụ thuộc khối lượng, thời điểm và địa điểm giao. Gửi yêu cầu để nhận báo giá chính xác.</p>}
      <div className="mt-4">
        <label htmlFor="qty" className="mb-1.5 block text-[13px] font-semibold text-ink">Số lượng ({p.unit})</label>
        <div className="flex h-11 w-44 items-stretch overflow-hidden rounded-sm border border-line-strong bg-white">
          <button type="button" className="grid w-11 place-items-center text-ink hover:bg-surface-50" onClick={() => setQty((q) => Math.max(1, (q || 1) - 1))} aria-label="Giảm số lượng"><IconMinus size={18} /></button>
          <input id="qty" inputMode="decimal" type="number" min={1} step="any" value={Number.isFinite(qty) ? qty : ""} onChange={(e) => setQty(parseFloat(e.target.value))} className="w-full min-w-0 border-x border-line text-center text-base font-semibold" />
          <button type="button" className="grid w-11 place-items-center text-ink hover:bg-surface-50" onClick={() => setQty((q) => (q || 0) + 1)} aria-label="Tăng số lượng"><IconPlus size={18} /></button>
        </div>
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <button type="button" disabled={!valid} onClick={() => addQuote(qty)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent-500 px-5 text-sm font-bold text-ink hover:bg-accent-600 fx-btn disabled:opacity-50">
          <IconQuote size={18} /> Yêu cầu báo giá
        </button>
        <button type="button" disabled={!valid} onClick={() => addCart(qty)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-600 px-5 text-sm font-bold text-white hover:bg-brand-700 fx-btn disabled:opacity-50">
          <IconCart size={18} /> Thêm vào giỏ
        </button>
      </div>
      <p className="mt-3 text-sm"><Link href="/bao-gia" className="font-semibold text-brand-600 fx-link">Xem danh sách báo giá →</Link></p>
    </div>
  );
}
