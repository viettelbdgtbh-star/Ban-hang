import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/data/catalog";
import { site } from "@/config/site";
import { DemoBadge, PageHeader, btn } from "@/components/ui";

export const metadata: Metadata = { title: "Giới thiệu", description: `Giới thiệu ${site.brandName} – lĩnh vực, năng lực cung ứng, quy trình phục vụ và cam kết chất lượng.` };

const PROCESS = [
  ["Tiếp nhận nhu cầu", "Qua website, điện thoại hoặc Zalo (khi được cấu hình)."],
  ["Tư vấn & báo giá", "Đề xuất chủng loại phù hợp, báo giá theo khối lượng và địa điểm."],
  ["Xác nhận đơn", "Thống nhất giá, tiến độ, phương thức thanh toán bằng văn bản."],
  ["Giao hàng", "Giao theo đợt phù hợp tiến độ thi công."],
  ["Nghiệm thu & chứng từ", "Kiểm đếm tại công trình, bàn giao chứng từ hàng hóa."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`Về ${site.brandName}`} desc={site.description} crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Giới thiệu" }]} />
      <div className="container grid grid-cols-1 gap-12 py-10 lg:grid-cols-[1fr_360px] lg:py-14">
        <div className="space-y-10">
          <section>
            <h2 className="text-2xl font-bold">Lĩnh vực hoạt động</h2>
            <p className="mt-3 text-ink-muted">Kinh doanh và phân phối vật liệu xây dựng cho nhà thầu, chủ công trình, đại lý, doanh nghiệp xây dựng và khách hàng cá nhân.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Danh mục vật liệu</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {categories.map((c) => <li key={c.slug}><Link href={`/san-pham?danh-muc=${c.slug}`} className="block rounded-md border border-line p-4 hover:border-brand-600"><strong>{c.name}</strong><span className="mt-1 block text-sm text-ink-muted">{c.description}</span></Link></li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Năng lực cung ứng</h2>
            <div className="mt-4 rounded-md border border-dashed border-line-strong bg-surface-50 p-5">
              <DemoBadge>Chờ doanh nghiệp cung cấp</DemoBadge>
              <p className="mt-3 text-sm text-ink-muted">Khu vực này dành cho thông tin đã xác minh: hệ thống kho bãi, phương tiện vận chuyển, khu vực phục vụ, đối tác nhà sản xuất, chứng nhận. Website không hiển thị số liệu năng lực khi chưa có dữ liệu thật.</p>
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Quy trình phục vụ</h2>
            <ol className="mt-4 space-y-3">
              {PROCESS.map(([t, d], i) => (
                <li key={t} className="flex gap-4 rounded-md border border-line p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-brand-600 font-mono text-sm font-bold text-white">{i + 1}</span>
                  <div><p className="font-semibold">{t}</p><p className="text-sm text-ink-muted">{d}</p></div>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Cam kết chất lượng</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-muted">
              <li>Thông tin sản phẩm thể hiện rõ quy cách, đơn vị tính, nguồn gốc trên báo giá.</li>
              <li>Hàng hóa kèm chứng từ theo quy định hiện hành.</li>
              <li>Báo giá minh bạch: tách rõ giá hàng, phí vận chuyển, thuế.</li>
            </ul>
          </section>
        </div>
        <aside className="h-fit rounded-lg bg-brand-900 p-6 text-white lg:sticky lg:top-[140px]">
          <p className="text-lg font-semibold">Cần báo giá cho công trình?</p>
          <p className="mt-2 text-sm text-brand-100">Gửi danh sách vật tư để nhận báo giá theo khối lượng.</p>
          <Link href="/bao-gia" className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-accent-500 text-sm font-bold text-ink">Nhận báo giá</Link>
          <Link href="/lien-he" className={`${btn.ghostInverse} mt-2 w-full`}>Liên hệ</Link>
        </aside>
      </div>
    </>
  );
}
