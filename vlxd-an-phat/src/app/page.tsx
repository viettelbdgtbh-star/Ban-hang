import Link from "next/link";
import { categories, products } from "@/data/catalog";
import { projects } from "@/data/projects";
import { site } from "@/config/site";
import { HeroArt } from "@/components/HeroArt";
import { CategoryArt } from "@/components/CategoryArt";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { DemoBadge, SectionHeading, btn } from "@/components/ui";
import { IconArrowRight, IconClipboard, IconLayers, IconQuote, IconShield, IconTruck } from "@/components/icons";

const VALUES = [
  { icon: IconLayers, title: "Đa dạng chủng loại", desc: "8 nhóm vật liệu từ phần thô đến hoàn thiện, đặt một nơi." },
  { icon: IconQuote, title: "Báo giá theo khối lượng", desc: "Gửi danh sách vật tư, nhận báo giá theo số lượng và địa điểm." },
  { icon: IconTruck, title: "Giao theo tiến độ", desc: "Điều phối giao hàng theo tiến độ công trình, xác nhận khi báo giá." },
  { icon: IconShield, title: "Minh bạch chứng từ", desc: "Thông tin quy cách, nguồn gốc được thể hiện rõ trên báo giá." },
];

const STEPS = [
  { n: "01", t: "Gửi nhu cầu", d: "Chọn sản phẩm hoặc tải lên danh sách vật tư, nhập địa điểm giao." },
  { n: "02", t: "Nhận báo giá", d: "Bộ phận kinh doanh liên hệ, gửi báo giá chi tiết theo khối lượng." },
  { n: "03", t: "Xác nhận đơn", d: "Thống nhất giá, tiến độ giao và phương thức thanh toán." },
  { n: "04", t: "Giao & nghiệm thu", d: "Giao hàng theo đợt, kiểm đếm và nghiệm thu tại công trình." },
];

const SEGMENTS = [
  { t: "Nhà thầu", d: "Báo giá theo hạng mục, giao theo đợt, đối chiếu khối lượng." },
  { t: "Doanh nghiệp & chủ đầu tư", d: "Cung ứng cho dự án, hồ sơ chứng từ đầy đủ." },
  { t: "Đại lý", d: "Chính sách giá đại lý – liên hệ để được tư vấn." },
  { t: "Khách hàng cá nhân", d: "Tư vấn chọn vật liệu cho sửa chữa, xây nhà ở." },
];

const FAQ = [
  { q: "Vì sao nhiều sản phẩm hiển thị “Liên hệ báo giá”?", a: "Giá vật liệu xây dựng thay đổi theo thời điểm, khối lượng và địa điểm giao. Quý khách gửi yêu cầu để nhận báo giá chính xác cho công trình." },
  { q: "Tôi có thể gửi danh sách vật tư dạng file không?", a: "Có. Form báo giá nhận tệp PDF, ảnh chụp, Excel, Word hoặc CSV tối đa 5MB." },
  { q: "Đặt hàng online có phải thanh toán ngay không?", a: "Không. Đơn hàng trực tuyến là yêu cầu đặt hàng; chúng tôi liên hệ xác nhận giá, phí vận chuyển và tiến độ trước khi chốt đơn. Website chưa thu tiền trực tuyến." },
  { q: "Làm sao biết yêu cầu đã được tiếp nhận?", a: "Sau khi gửi thành công, hệ thống cấp mã yêu cầu (BG-… hoặc DH-…). Quý khách dùng mã cùng số điện thoại để tra cứu trạng thái." },
];

export default function Home() {
  const counts = Object.fromEntries(categories.map((c) => [c.slug, products.filter((p) => p.category === c.slug).length]));
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <div className="container grid items-center gap-8 py-12 md:py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-10 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-sm bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-brand-100">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden /> Cung ứng vật liệu xây dựng B2B &amp; B2C
            </p>
            <h1 className="mt-5 text-[32px] font-extrabold leading-[1.12] tracking-tight sm:text-[44px] lg:text-[42px] xl:text-[50px]">
              <span className="block">VẬT LIỆU CHẤT LƯỢNG –</span>
              <span className="block"><span className="text-accent-500">VỮNG BỀN</span> MỌI CÔNG TRÌNH</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-brand-100 sm:text-lg sm:leading-8">
              Giải pháp cung ứng vật liệu xây dựng dành cho nhà thầu, doanh nghiệp và khách hàng cá nhân.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/san-pham" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-bold text-brand-900 hover:bg-brand-50 fx-btn">
                KHÁM PHÁ SẢN PHẨM <IconArrowRight size={18} />
              </Link>
              <Link href="/bao-gia" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent-500 px-6 text-sm font-bold text-ink hover:bg-accent-600 fx-btn">
                <IconQuote size={18} /> NHẬN BÁO GIÁ NGAY
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2 text-sm">
              {categories.slice(0, 5).map((c) => (
                <li key={c.slug}><Link href={`/san-pham?danh-muc=${c.slug}`} className="inline-flex min-h-9 items-center rounded-sm border border-white/20 px-3 text-brand-100 hover:border-white hover:text-white">{c.short}</Link></li>
              ))}
            </ul>
          </div>
          <div className="fx-parallax relative mx-auto hidden aspect-[56/44] w-full max-w-[560px] sm:block">
            <HeroArt />
          </div>
        </div>
      </section>

      {/* GIÁ TRỊ */}
      <section aria-label="Giá trị cung ứng" className="border-b border-line">
        <div className="container"><div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: I, title, desc }) => (
            <div key={title} className="flex gap-3 bg-white py-5 sm:px-4 lg:py-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-600"><I size={20} /></span>
              <div><p className="font-semibold text-ink">{title}</p><p className="mt-0.5 text-sm text-ink-muted">{desc}</p></div>
            </div>
          ))}
        </div></div>
      </section>

      {/* DANH MỤC */}
      <section className="py-12 md:py-20" id="danh-muc">
        <div className="container">
          <SectionHeading eyebrow="Danh mục sản phẩm" title="Vật liệu cho mọi hạng mục công trình" desc="Từ phần thô đến hoàn thiện – chọn danh mục để xem sản phẩm và gửi yêu cầu báo giá." action={{ href: "/san-pham", label: "Xem tất cả sản phẩm" }} />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-6">
            {categories.map((c, i) => (
              <Link key={c.slug} href={`/san-pham?danh-muc=${c.slug}`} data-fw={i * 5 + 2} className="fx-card group overflow-hidden rounded-md border border-line bg-white">
                <div className="aspect-[16/11] overflow-hidden"><CategoryArt slug={c.slug} className="h-full w-full transition-transform duration-300 group-hover:scale-105" /></div>
                <div className="flex items-center justify-between gap-2 p-3 sm:p-4">
                  <div>
                    <h3 className="text-[15px] font-semibold leading-5 text-ink group-hover:text-brand-600">{c.name}</h3>
                    <p className="mt-0.5 text-xs text-ink-muted">{counts[c.slug]} sản phẩm</p>
                  </div>
                  <IconArrowRight size={18} className="hidden shrink-0 text-brand-600 sm:block" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SẢN PHẨM NỔI BẬT */}
      <section className="bg-surface-50 py-12 md:py-20">
        <div className="container">
          <SectionHeading eyebrow="Sản phẩm" title="Sản phẩm nổi bật" desc="Giá được báo theo khối lượng và địa điểm giao. Thêm sản phẩm vào danh sách để nhận báo giá một lần cho nhiều mặt hàng." action={{ href: "/san-pham", label: "Tìm & lọc sản phẩm" }} />
          {site.demoMode && <div className="mb-5"><DemoBadge>Sản phẩm là dữ liệu minh họa – chưa phải danh mục kinh doanh chính thức</DemoBadge></div>}
          <FeaturedProducts />
        </div>
      </section>

      {/* QUY TRÌNH BÁO GIÁ */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="overflow-hidden rounded-lg bg-brand-900 text-white">
            <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-500">Yêu cầu báo giá</p>
                <h2 className="mt-3 text-[26px] font-bold leading-tight md:text-4xl">Một danh sách vật tư –<br />một báo giá trọn gói</h2>
                <p className="mt-4 text-brand-100">Chọn nhiều sản phẩm, nhập số lượng và địa điểm giao hoặc tải lên bảng khối lượng. Hệ thống cấp mã yêu cầu để quý khách theo dõi trạng thái.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/bao-gia" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent-500 px-6 text-sm font-bold text-ink hover:bg-accent-600 fx-btn"><IconClipboard size={18} /> Tạo yêu cầu báo giá</Link>
                  <Link href="/tra-cuu" className={btn.ghostInverse}>Tra cứu yêu cầu</Link>
                </div>
              </div>
              <ol className="grid gap-px overflow-hidden rounded-md bg-white/10 sm:grid-cols-2">
                {STEPS.map((s) => (
                  <li key={s.n} className="bg-brand-900 p-5">
                    <span className="font-mono text-sm font-bold text-accent-500">{s.n}</span>
                    <p className="mt-2 text-lg font-semibold">{s.t}</p>
                    <p className="mt-1 text-sm leading-6 text-brand-100">{s.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* KHÁCH HÀNG & GIỚI THIỆU */}
      <section className="border-y border-line bg-surface-50 py-12 md:py-20" id="gioi-thieu">
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Về An Phát" title="Đối tác cung ứng cho nhà thầu và chủ công trình" />
            <div className="-mt-4 space-y-4 text-ink-muted">
              <p><strong className="text-ink">Lĩnh vực:</strong> kinh doanh và phân phối vật liệu xây dựng phần thô, vật liệu hoàn thiện, thiết bị vệ sinh và vật tư điện nước.</p>
              <p><strong className="text-ink">Năng lực cung ứng:</strong> nội dung năng lực (kho bãi, phương tiện, khu vực phục vụ) sẽ được cập nhật khi doanh nghiệp cung cấp thông tin chính thức.</p>
              <p><strong className="text-ink">Cam kết:</strong> báo giá rõ ràng theo quy cách – khối lượng – địa điểm; chứng từ hàng hóa theo quy định.</p>
            </div>
            <Link href="/gioi-thieu" className={`${btn.outline} mt-6`}>Tìm hiểu thêm</Link>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SEGMENTS.map((s) => (
              <li key={s.t} className="rounded-md border border-line bg-white p-5">
                <p className="font-semibold text-ink">{s.t}</p>
                <p className="mt-1 text-sm leading-6 text-ink-muted">{s.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DỰ ÁN */}
      <section className="py-12 md:py-20">
        <div className="container">
          <SectionHeading eyebrow="Dự án & công trình" title="Dự án tiêu biểu" desc="Khu vực trưng bày dự án thực tế – hiện đang hiển thị khung minh họa, sẽ thay bằng công trình thật." action={{ href: "/du-an", label: "Xem dự án" }} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
            {projects.map((pj, i) => (
              <article key={pj.id} className="overflow-hidden rounded-md border border-line bg-white">
                <div className="relative aspect-video">
                  <CategoryArt slug={(["sat-thep", "gach", "hoan-thien"] as const)[i % 3]} className="h-full w-full" />
                  {pj.sample && <DemoBadge className="absolute left-3 top-3">Minh họa</DemoBadge>}
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{pj.type}</p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">{pj.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">Địa điểm: {pj.location ?? "Đang cập nhật"}</p>
                  <p className="mt-3 text-sm text-ink-muted">Vật liệu: {pj.materials.join(", ")}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-surface-50 py-12 md:py-20">
        <div className="container grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="self-start"><SectionHeading eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" desc="Chưa thấy câu trả lời? Gửi câu hỏi trong phần ghi chú của form báo giá." /></div>
          <div className="divide-y divide-line rounded-md border border-line bg-white">
            {FAQ.map((f) => (
              <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink">
                  {f.q}<span className="mt-0.5 text-brand-600 transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
