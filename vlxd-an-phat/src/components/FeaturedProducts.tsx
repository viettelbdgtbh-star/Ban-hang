"use client";

import { useState } from "react";
import { categories, products } from "@/data/catalog";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  const [cat, setCat] = useState<string>("all");
  const featured = products.filter((p) => p.featured);
  const list = cat === "all" ? featured : products.filter((p) => p.category === cat).slice(0, 8);
  const tabs = [{ slug: "all", short: "Nổi bật" }, ...categories];
  return (
    <div>
      <div role="tablist" aria-label="Lọc theo danh mục" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {tabs.map((t) => (
          <button
            key={t.slug}
            role="tab"
            aria-selected={cat === t.slug}
            onClick={() => setCat(t.slug)}
            className={`min-h-10 shrink-0 rounded-sm border px-4 text-sm font-semibold transition-colors ${cat === t.slug ? "border-brand-600 bg-brand-600 text-white" : "border-line bg-white text-ink hover:border-brand-600"}`}
          >
            {t.short}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {list.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}
