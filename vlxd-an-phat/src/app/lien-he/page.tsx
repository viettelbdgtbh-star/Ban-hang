import type { Metadata } from "next";
import Link from "next/link";
import { PENDING, site, telHref, zaloHref } from "@/config/site";
import { PageHeader, btn } from "@/components/ui";
import { IconChat, IconMail, IconMap, IconPhone } from "@/components/icons";

export const metadata: Metadata = { title: "Liên hệ" };

export default function ContactPage() {
  const rows = [
    { icon: IconMap, label: "Địa chỉ", value: site.address, href: null },
    { icon: IconPhone, label: "Hotline", value: site.hotline, href: site.hotline ? telHref(site.hotline) : null },
    { icon: IconChat, label: "Zalo", value: site.zalo, href: site.zalo ? zaloHref(site.zalo) : null },
    { icon: IconMail, label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : null },
  ];
  return (
    <>
      <PageHeader title="Liên hệ" crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Liên hệ" }]} />
      <div className="container grid grid-cols-1 gap-8 py-10 lg:grid-cols-2 lg:py-14">
        <ul className="divide-y divide-line rounded-lg border border-line">
          {rows.map(({ icon: I, label, value, href }) => (
            <li key={label} className="flex items-center gap-4 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-brand-50 text-brand-600"><I size={20} /></span>
              <div>
                <p className="text-sm text-ink-muted">{label}</p>
                {value && href ? <a href={href} className="font-semibold text-ink hover:text-brand-600">{value}</a> : <p className="font-semibold text-ink">{value ?? PENDING}</p>}
              </div>
            </li>
          ))}
          <li className="p-5 text-sm text-ink-muted">Giờ làm việc: {site.workingHours ?? PENDING}</li>
        </ul>
        <div className="rounded-lg bg-surface-50 p-6">
          <h2 className="text-xl font-bold">Gửi yêu cầu trực tuyến</h2>
          <p className="mt-2 text-ink-muted">Trong khi thông tin liên hệ chính thức đang được cập nhật, quý khách vui lòng gửi yêu cầu qua form – yêu cầu được lưu và cấp mã tra cứu.</p>
          <Link href="/bao-gia" className={`${btn.accent} mt-5`}>Tạo yêu cầu báo giá</Link>
        </div>
      </div>
    </>
  );
}
