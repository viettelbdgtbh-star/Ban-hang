"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { categories } from "@/data/catalog";
import { site } from "@/config/site";
import { useStore } from "./StoreProvider";
import { IconCart, IconChevronDown, IconClose, IconMenu, IconQuote, IconSearch } from "./icons";

const NAV = [
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/du-an", label: "Dự án" },
  { href: "/bao-gia", label: "Yêu cầu báo giá" },
  { href: "/lien-he", label: "Liên hệ" },
];

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-sm" aria-label={`${site.brandName} – Trang chủ`}>
      <span className={`grid h-9 w-9 place-items-center rounded-md ${inverse ? "bg-white text-brand-900" : "bg-brand-600 text-white"}`} aria-hidden>
        <svg width="20" height="20" viewBox="0 0 20 20"><path d="M2 17 10 3l8 14z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M6.5 17h7" stroke="#F28C28" strokeWidth="2.4" strokeLinecap="round" /></svg>
      </span>
      <span className="leading-none">
        <span className={`block text-[11px] font-semibold tracking-[0.18em] ${inverse ? "text-brand-100" : "text-ink-muted"}`}>VLXD</span>
        <span className={`block text-lg font-extrabold tracking-tight ${inverse ? "text-white" : "text-ink"}`}>AN PHÁT</span>
      </span>
    </Link>
  );
}

function SearchBox({ id, autoFocus = false }: { id: string; autoFocus?: boolean }) {
  const router = useRouter();
  const sp = useSearchParams();
  const pathname = usePathname();
  const [q, setQ] = useState("");
  useEffect(() => { if (pathname === "/san-pham") setQ(sp.get("q") ?? ""); }, [pathname, sp]);
  return (
    <form
      role="search"
      action="/san-pham"
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (q.trim()) params.set("q", q.trim());
        router.push(`/san-pham${params.toString() ? `?${params}` : ""}`);
      }}
      className="relative w-full"
    >
      <label htmlFor={id} className="sr-only">Tìm sản phẩm</label>
      <input
        id={id}
        name="q"
        type="search"
        value={q}
        autoFocus={autoFocus}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Tìm thép, xi măng, gạch, mã sản phẩm…"
        className="h-11 w-full rounded-md border border-line-strong bg-surface-50 pl-4 pr-12 text-base text-ink placeholder:text-ink-muted focus:border-brand-600 focus:bg-white"
        autoComplete="off"
      />
      <button type="submit" className="absolute right-1 top-1 grid h-9 w-10 place-items-center rounded-sm bg-brand-600 text-white hover:bg-brand-700 fx-btn" aria-label="Tìm kiếm">
        <IconSearch size={18} />
      </button>
    </form>
  );
}

function Badge({ n }: { n: number }) {
  if (!n) return null;
  return <span className="absolute -right-1.5 -top-1.5 min-w-5 rounded-full bg-accent-500 px-1.5 text-center text-[11px] font-bold leading-5 text-ink">{n > 99 ? "99+" : n}</span>;
}

function HeaderInner() {
  const { cart, quote, ready } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [cats, setCats] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMenu(false); setCats(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);
  const cartCount = ready ? cart.length : 0;
  const quoteCount = ready ? quote.length : 0;

  return (
    <header className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? "border-line shadow-card" : "border-transparent"}`}>
      <div className="container flex h-16 items-center gap-3 lg:h-[72px] lg:gap-6">
        <button className="-ml-2 grid h-11 w-11 place-items-center rounded-md text-ink lg:hidden" onClick={() => setMenu(true)} aria-label="Mở menu" aria-expanded={menu}>
          <IconMenu size={22} />
        </button>
        <Logo />
        <div className="hidden flex-1 md:block lg:max-w-xl"><SearchBox id="search-desktop" /></div>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link href="/bao-gia" className="relative hidden h-11 items-center gap-2 rounded-md bg-accent-500 px-4 text-sm font-semibold text-ink hover:bg-accent-600 fx-btn sm:flex">
            <IconQuote size={18} /> Báo giá
            <Badge n={quoteCount} />
          </Link>
          <Link href="/bao-gia" className="relative grid h-11 w-11 place-items-center rounded-md text-ink sm:hidden" aria-label={`Danh sách báo giá (${quoteCount})`}>
            <IconQuote size={22} /><Badge n={quoteCount} />
          </Link>
          <Link href="/gio-hang" className="relative grid h-11 w-11 place-items-center rounded-md text-ink hover:bg-surface-50" aria-label={`Giỏ hàng (${cartCount} sản phẩm)`}>
            <IconCart size={22} /><Badge n={cartCount} />
          </Link>
        </div>
      </div>
      <div className="container pb-3 md:hidden"><SearchBox id="search-mobile" /></div>

      {/* Thanh điều hướng desktop */}
      <nav aria-label="Điều hướng chính" className="hidden border-t border-line lg:block">
        <div className="container flex h-12 items-center gap-1 text-sm font-medium">
          <div className="relative" onMouseLeave={() => setCats(false)}>
            <button
              className="flex h-12 items-center gap-1.5 px-3 font-semibold text-brand-600"
              aria-expanded={cats}
              aria-controls="mega-cats"
              onClick={() => setCats((v) => !v)}
              onMouseEnter={() => setCats(true)}
            >
              <IconMenu size={18} /> Danh mục sản phẩm <IconChevronDown size={16} />
            </button>
            {cats && (
              <div id="mega-cats" className="absolute left-0 top-12 grid w-[640px] grid-cols-2 gap-1 rounded-b-lg border border-line bg-white p-3 shadow-card">
                {categories.map((c) => (
                  <Link key={c.slug} href={`/san-pham?danh-muc=${c.slug}`} className="rounded-md px-3 py-2.5 hover:bg-brand-50">
                    <span className="block font-semibold text-ink">{c.name}</span>
                    <span className="block text-xs text-ink-muted">{c.description}</span>
                  </Link>
                ))}
                <Link href="/san-pham" className="col-span-2 mt-1 rounded-md bg-surface-50 px-3 py-2.5 text-center font-semibold text-brand-600">Xem tất cả sản phẩm →</Link>
              </div>
            )}
          </div>
          <Link href="/san-pham" aria-current={pathname.startsWith("/san-pham") ? "page" : undefined} className={`fx-nav px-3 py-3 hover:text-brand-600 ${pathname.startsWith("/san-pham") ? "text-brand-600" : "text-ink"}`}>Sản phẩm</Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined} className={`fx-nav px-3 py-3 hover:text-brand-600 ${pathname === n.href ? "text-brand-600" : "text-ink"}`}>{n.label}</Link>
          ))}
          <Link href="/tra-cuu" className="fx-nav ml-auto px-3 py-3 text-ink-muted hover:text-brand-600">Tra cứu yêu cầu</Link>
        </div>
      </nav>

      {/* Menu mobile */}
      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="absolute inset-0 bg-ink/40" aria-label="Đóng menu" onClick={() => setMenu(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white">
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <Logo />
              <button className="grid h-11 w-11 place-items-center rounded-md" onClick={() => setMenu(false)} aria-label="Đóng menu"><IconClose size={22} /></button>
            </div>
            <div className="p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">Danh mục</p>
              <ul className="grid grid-cols-2 gap-2">
                {categories.map((c) => (
                  <li key={c.slug}><Link href={`/san-pham?danh-muc=${c.slug}`} className="flex min-h-11 items-center rounded-md bg-surface-50 px-3 text-sm font-medium text-ink">{c.short}</Link></li>
                ))}
              </ul>
              <p className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-ink-muted">Trang</p>
              <ul className="divide-y divide-line border-y border-line">
                {[{ href: "/san-pham", label: "Tất cả sản phẩm" }, ...NAV, { href: "/tra-cuu", label: "Tra cứu yêu cầu" }].map((n) => (
                  <li key={n.href}><Link href={n.href} className="flex min-h-12 items-center text-base font-medium text-ink">{n.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function Header() {
  return (
    <Suspense fallback={<header className="sticky top-0 z-40 h-[124px] border-b border-line bg-white md:h-16 lg:h-[121px]" />}>
      <HeaderInner />
    </Suspense>
  );
}
