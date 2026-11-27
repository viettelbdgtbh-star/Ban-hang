import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryBySlug, productBySlug, products } from "@/data/catalog";
import { site } from "@/config/site";
import { CategoryArt } from "@/components/CategoryArt";
import { ProductCard } from "@/components/ProductCard";
import { DemoBadge, PageHeader, SectionHeading } from "@/components/ui";
import { ProductBuyBox } from "./ProductBuyBox";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return { title: "Không tìm thấy sản phẩm" };
  return { title: p.name, description: `${p.name} – ${p.spec}. ${p.summary}` };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const cat = categoryBySlug(p.category)!;
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    category: cat.name,
    description: p.summary,
    ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHeader title={p.name} crumbs={[{ href: "/", label: "Trang chủ" }, { href: "/san-pham", label: "Sản phẩm" }, { href: `/san-pham?danh-muc=${cat.slug}`, label: cat.name }, { label: p.sku }]} />
      <div className="container grid grid-cols-1 gap-8 py-8 lg:grid-cols-2 lg:gap-14 lg:py-12">
        <div className="relative overflow-hidden rounded-lg border border-line">
          <CategoryArt slug={p.category} label={`Minh họa ${cat.name}`} className="aspect-[4/3] h-auto w-full" />
          {p.sample && <DemoBadge className="absolute left-3 top-3">Ảnh & dữ liệu minh họa</DemoBadge>}
        </div>
        <div>
          <p className="text-sm text-ink-muted">Mã SP: <span className="font-mono font-semibold text-ink">{p.sku}</span> · {cat.name}</p>
          <p className="mt-4 text-base leading-7 text-ink-muted">{p.summary}</p>
          <dl className="mt-6 divide-y divide-line overflow-hidden rounded-md border border-line text-sm">
            {[{ label: "Quy cách", value: p.spec }, { label: "Đơn vị tính", value: p.unit }, { label: "Thương hiệu / NSX", value: p.brand ?? "Đang cập nhật" }, ...(p.minOrder ? [{ label: "Đặt tối thiểu (gợi ý)", value: `${p.minOrder} ${p.unit}` }] : []), ...p.attributes].map((a) => (
              <div key={a.label} className="grid grid-cols-[40%_60%]">
                <dt className="bg-surface-50 px-4 py-3 font-medium text-ink-muted">{a.label}</dt>
                <dd className="px-4 py-3 text-ink">{a.value}</dd>
              </div>
            ))}
          </dl>
          <ProductBuyBox product={p} />
          {site.demoMode && <p className="mt-4 text-xs text-ink-muted">Thông số mang tính minh họa, cần xác nhận với nhà cung cấp trước khi đặt hàng.</p>}
        </div>
      </div>
      {related.length > 0 && (
        <section className="border-t border-line bg-surface-50 py-12">
          <div className="container">
            <SectionHeading title="Sản phẩm cùng danh mục" action={{ href: `/san-pham?danh-muc=${cat.slug}`, label: `Xem ${cat.short}` }} />
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
