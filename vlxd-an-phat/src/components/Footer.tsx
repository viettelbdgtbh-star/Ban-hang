import Link from "next/link";
import { categories } from "@/data/catalog";
import { PENDING, site, telHref } from "@/config/site";
import { Logo } from "./Header";
import { IconMail, IconMap, IconPhone } from "./icons";

export function Footer() {
  const socials = [
    { k: "Facebook", v: site.social.facebook },
    { k: "YouTube", v: site.social.youtube },
    { k: "TikTok", v: site.social.tiktok },
  ];
  return (
    <footer className="bg-brand-900 pb-24 text-white md:pb-0">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo inverse />
          <p className="mt-4 max-w-xs text-sm leading-6 text-brand-100">{site.description}</p>
          <dl className="mt-5 space-y-1 text-sm text-brand-100">
            <div><dt className="inline">Pháp nhân: </dt><dd className="inline text-white">{site.legalName ?? PENDING}</dd></div>
            <div><dt className="inline">MST: </dt><dd className="inline text-white">{site.taxCode ?? PENDING}</dd></div>
          </dl>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-100">Sản phẩm</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}><Link href={`/san-pham?danh-muc=${c.slug}`} className="text-white/90 hover:text-white hover:underline">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-100">Hỗ trợ khách hàng</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/bao-gia" className="text-white/90 hover:underline">Yêu cầu báo giá</Link></li>
            <li><Link href="/tra-cuu" className="text-white/90 hover:underline">Tra cứu yêu cầu</Link></li>
            <li><Link href="/chinh-sach#giao-hang" className="text-white/90 hover:underline">Chính sách giao hàng</Link></li>
            <li><Link href="/chinh-sach#doi-tra" className="text-white/90 hover:underline">Chính sách đổi trả</Link></li>
            <li><Link href="/chinh-sach#bao-mat" className="text-white/90 hover:underline">Chính sách bảo mật</Link></li>
            <li><Link href="/chinh-sach#dieu-khoan" className="text-white/90 hover:underline">Điều khoản sử dụng</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-100">Liên hệ</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5"><IconMap size={18} className="mt-0.5 shrink-0 text-accent-500" /><span>{site.address ?? `Địa chỉ: ${PENDING}`}</span></li>
            <li className="flex gap-2.5"><IconPhone size={18} className="mt-0.5 shrink-0 text-accent-500" />
              {site.hotline ? <a href={telHref(site.hotline)} className="font-semibold hover:underline">{site.hotline}</a> : <span>Hotline: {PENDING}</span>}
            </li>
            <li className="flex gap-2.5"><IconMail size={18} className="mt-0.5 shrink-0 text-accent-500" />
              {site.email ? <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a> : <span>Email: {PENDING}</span>}
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {socials.map((s) =>
              s.v ? (
                <a key={s.k} href={s.v} target="_blank" rel="noopener noreferrer" className="rounded-sm border border-white/30 px-3 py-1.5 text-xs font-medium hover:bg-white/10">{s.k}</a>
              ) : (
                <span key={s.k} className="rounded-sm border border-white/15 px-3 py-1.5 text-xs text-brand-100" title="Chưa cấu hình">{s.k} · {PENDING}</span>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-xs text-brand-100 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.brandName}. Tên thương hiệu đang dùng tạm.</p>
          {site.demoMode && <p>Bản demo – dữ liệu sản phẩm và dự án là dữ liệu minh họa.</p>}
        </div>
      </div>
    </footer>
  );
}
