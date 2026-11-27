import Link from "next/link";
import type { ReactNode } from "react";
import { IconInfo } from "./icons";

export function DemoBadge({ children = "Dữ liệu minh họa", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-sm bg-warn-50 px-2 py-0.5 text-[11px] font-semibold text-warn-700 ring-1 ring-inset ring-warn-700/20 ${className}`}>
      <IconInfo size={12} /> {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, desc, action }: { eyebrow?: string; title: string; desc?: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-600">{eyebrow}</p>}
        <h2 className="text-2xl font-bold tracking-tight text-ink md:text-[32px] md:leading-10">{title}</h2>
        {desc && <p className="mt-3 text-base text-ink-muted">{desc}</p>}
      </div>
      {action && (
        <Link href={action.href} className="shrink-0 text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline">{action.label} →</Link>
      )}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Đường dẫn" className="text-sm text-ink-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {it.href ? <Link href={it.href} className="-my-2.5 inline-flex min-h-10 items-center hover:text-brand-600 hover:underline">{it.label}</Link> : <span aria-current="page" className="text-ink">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ title, desc, crumbs }: { title: string; desc?: string; crumbs: { href?: string; label: string }[] }) {
  return (
    <div className="border-b border-line bg-surface-50">
      <div className="container py-8 md:py-10">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-3 text-[28px] font-bold leading-9 tracking-tight text-ink md:text-4xl md:leading-[44px]">{title}</h1>
        {desc && <p className="mt-2 max-w-2xl text-ink-muted">{desc}</p>}
      </div>
    </div>
  );
}

export const btn = {
  primary: "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand-600 px-5 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60",
  accent: "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent-500 px-5 text-sm font-semibold text-ink hover:bg-accent-600 disabled:opacity-60",
  outline: "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line-strong bg-white px-5 text-sm font-semibold text-ink hover:border-brand-600 hover:text-brand-600 disabled:opacity-60",
  ghostInverse: "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/40 px-6 text-sm font-semibold text-white hover:bg-white/10",
};

export const field = {
  label: "mb-1.5 block text-[13px] font-semibold text-ink",
  input: "h-11 w-full rounded-sm border border-line-strong bg-white px-3 text-base text-ink placeholder:text-ink-muted/70 focus:border-brand-600 aria-[invalid=true]:border-danger-600",
  textarea: "w-full rounded-sm border border-line-strong bg-white px-3 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-brand-600",
  error: "mt-1 text-[13px] font-medium text-danger-600",
};
