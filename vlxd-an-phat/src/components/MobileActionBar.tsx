import Link from "next/link";
import { site, telHref, zaloHref } from "@/config/site";
import { IconChat, IconPhone, IconQuote } from "./icons";

/** Thanh hành động dính đáy cho mobile – thao tác một tay. Gọi/Zalo chỉ hiện khi đã cấu hình. */
export function MobileActionBar() {
  const cols = 1 + (site.hotline ? 1 : 0) + (site.zalo ? 1 : 0);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className={`grid gap-2 p-2 ${cols === 3 ? "grid-cols-3" : cols === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
        {site.hotline && (
          <a href={telHref(site.hotline)} className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-line-strong text-sm font-semibold text-ink">
            <IconPhone size={18} /> Gọi
          </a>
        )}
        {site.zalo && (
          <a href={zaloHref(site.zalo)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-line-strong text-sm font-semibold text-brand-600">
            <IconChat size={18} /> Zalo
          </a>
        )}
        <Link href="/bao-gia" className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent-500 text-sm font-bold text-ink">
          <IconQuote size={18} /> Nhận báo giá
        </Link>
      </div>
    </div>
  );
}
