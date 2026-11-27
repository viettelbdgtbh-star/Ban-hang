import type { Metadata } from "next";
import Link from "next/link";
import { categories, categoryBySlug, searchProducts, type SortKey } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { DemoBadge, PageHeader } from "@/components/ui";
import { IconFilter, IconSearch } from "@/components/icons";
import { site } from "@/config/site";

type SP = Promise<{ q?: string; "danh-muc"?: string; sx?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const cat = sp["danh-muc"] ? categoryBySlug(sp["danh-muc"]) : undefined;
  return { title: cat ? cat.name : "Sản phẩm", description: cat?.description ?? "Danh mục vật liệu xây dựng: sắt thép, xi măng, cát đá, gạch, sơn, thiết bị vệ sinh, điện nước." };
}

const SORTS: { v: SortKey; l: string }[] = [
  { v: "relevance", l: "Phù hợp nhất" },
  { v: "name-asc", l: "Tên A → Z" },
  { v: "name-desc", l: "Tên Z → A" },
  { v: "category", l: "Theo danh mục" },
];

export default async function ProductsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").slice(0, 100);
  const catSlug = sp["danh-muc"] && categoryBySlug(sp["danh-muc"]) ? sp["danh-muc"] : "";
  const sort = (SORTS.find((s) => s.v === sp.sx)?.v ?? "relevance") as SortKey;
  const list = searchProducts({ q, category: catSlug || undefined, sort });
  const cat = catSlug ? categoryBySlug(catSlug) : undefined;
  const href = (patch: Record<string, string>) => {
    const p = new URLSearchParams();
    const merged = { q, "danh-muc": catSlug, sx: sort === "relevance" ? "" : sort, ...patch };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, v));
    const s = p.toString();
    return `/san-pham${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title={cat ? cat.name : q ? `Kết quả cho “${q}”` : "Tất cả sản phẩm"}
        desc={cat?.description ?? "Tìm theo tên, mã sản phẩm hoặc quy cách. Lọc theo danh mục và gửi yêu cầu báo giá cho nhiều sản phẩm cùng lúc."}
        crumbs={[{ href: "/", label: "Trang chủ" }, { href: cat ? "/san-pham" : undefined, label: "Sản phẩm" }, ...(cat ? [{ label: cat.name }] : [])]}
      />
      <div className="container grid grid-cols-1 gap-8 py-8 lg:grid-cols-[260px_1fr] lg:py-10">
        {/* Bộ lọc */}
        <aside aria-label="Bộ lọc">
          <form action="/san-pham" method="get" className="space-y-4 lg:sticky lg:top-[140px] lg:space-y-5">
            <div className="hidden lg:block">
              <label htmlFor="f-q" className="mb-1.5 block text-[13px] font-semibold text-ink">Từ khóa</label>
              <div className="relative">
                <input id="f-q" name="q" defaultValue={q} placeholder="VD: thép D10, PCB40" className="h-11 w-full rounded-sm border border-line-strong pl-3 pr-10 text-base" />
                <IconSearch size={18} className="pointer-events-none absolute right-3 top-3 text-ink-muted" />
              </div>
            </div>
            <fieldset>
              <legend className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-ink"><IconFilter size={16} /> Danh mục</legend>
              <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0">
                {[{ slug: "", name: "Tất cả danh mục" }, ...categories].map((c) => (
                  <label key={c.slug || "all"} className="flex min-h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-sm border border-line px-3 text-sm has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50 has-[:checked]:font-semibold has-[:checked]:text-brand-700 lg:border-transparent">
                    <input type="radio" name="danh-muc" value={c.slug} defaultChecked={catSlug === c.slug} className="accent-brand-600" />
                    {c.name}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid grid-cols-[1fr_auto] items-end gap-2 lg:grid-cols-1 lg:gap-5">
              <div>
                <label htmlFor="f-sx" className="mb-1.5 block text-[13px] font-semibold text-ink">Sắp xếp</label>
                <select id="f-sx" name="sx" defaultValue={sort} className="h-11 w-full rounded-sm border border-line-strong bg-white px-3 text-base">
                  {SORTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
                </select>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="inline-flex min-h-11 flex-1 items-center justify-center rounded-md bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700 fx-btn">Áp dụng</button>
                <Link href="/san-pham" className="hidden min-h-11 items-center justify-center rounded-md border border-line-strong px-4 text-sm font-semibold text-ink lg:inline-flex">Xóa lọc</Link>
              </div>
            </div>
          </form>
        </aside>

        {/* Kết quả */}
        <section aria-live="polite" aria-label="Kết quả sản phẩm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-muted"><strong className="text-ink">{list.length}</strong> sản phẩm{q && <> khớp “{q}”</>}{cat && <> trong {cat.name}</>}</p>
            {site.demoMode && <DemoBadge />}
          </div>
          {(q || catSlug) && (
            <div className="mb-5 flex flex-wrap gap-2">
              {q && <Link href={href({ q: "" })} className="inline-flex min-h-10 items-center rounded-sm bg-brand-50 px-3 text-sm font-medium text-brand-700">Từ khóa: {q} ✕</Link>}
              {cat && <Link href={href({ "danh-muc": "" })} className="inline-flex min-h-10 items-center rounded-sm bg-brand-50 px-3 text-sm font-medium text-brand-700">{cat.short} ✕</Link>}
            </div>
          )}
          {list.length ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3 xl:gap-6">
              {list.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          ) : (
            <div className="rounded-md border border-dashed border-line-strong bg-surface-50 p-8 text-center">
              <p className="text-lg font-semibold text-ink">Chưa tìm thấy sản phẩm phù hợp</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">Thử từ khóa khác (không cần gõ dấu) hoặc gửi trực tiếp yêu cầu – chúng tôi sẽ tìm nguồn hàng cho quý khách.</p>
              <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
                <Link href="/san-pham" className="inline-flex min-h-11 items-center justify-center rounded-md border border-line-strong bg-white px-5 text-sm font-semibold">Xem tất cả</Link>
                <Link href={`/bao-gia${q ? `?yeu-cau=${encodeURIComponent(q)}` : ""}`} className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent-500 px-5 text-sm font-semibold text-ink">Gửi yêu cầu tìm hàng</Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
