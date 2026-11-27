import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { CategoryArt } from "@/components/CategoryArt";
import { DemoBadge, PageHeader, btn } from "@/components/ui";

export const metadata: Metadata = { title: "Dự án & công trình", description: "Dự án và công trình tiêu biểu đã cung ứng vật liệu." };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Dự án & công trình" desc="Khu vực giới thiệu công trình đã cung ứng: hình ảnh, địa điểm, vật liệu. Hiện là khung minh họa, chưa phải dự án thực tế." crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Dự án" }]} />
      <div className="container py-10 lg:py-14">
        <div className="mb-6"><DemoBadge>Toàn bộ dự án dưới đây là dữ liệu minh họa</DemoBadge></div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((pj, i) => (
            <article key={pj.id} className="overflow-hidden rounded-md border border-line">
              <div className="relative aspect-video"><CategoryArt slug={(["sat-thep", "gach", "hoan-thien"] as const)[i % 3]} className="h-full w-full" /><DemoBadge className="absolute left-3 top-3">Minh họa</DemoBadge></div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{pj.type}</p>
                <h2 className="mt-1 text-lg font-semibold">{pj.title}</h2>
                <dl className="mt-3 space-y-1 text-sm">
                  <div><dt className="inline text-ink-muted">Địa điểm: </dt><dd className="inline">{pj.location ?? "Đang cập nhật"}</dd></div>
                  <div><dt className="inline text-ink-muted">Năm: </dt><dd className="inline">{pj.year ?? "Đang cập nhật"}</dd></div>
                  <div><dt className="inline text-ink-muted">Vật liệu cung ứng: </dt><dd className="inline">{pj.materials.join(", ")}</dd></div>
                </dl>
                <p className="mt-3 text-sm text-ink-muted">{pj.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm text-ink-muted">Cập nhật dự án: sửa tệp <code className="rounded-sm bg-surface-50 px-1.5 py-0.5">src/data/projects.ts</code> (hoặc kết nối CMS).</p>
        <Link href="/bao-gia" className={`${btn.primary} mt-4`}>Gửi yêu cầu cho công trình của bạn</Link>
      </div>
    </>
  );
}
