import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Chế độ demo: chặn index. Tắt demoMode + đặt siteUrl khi lên production.
  if (site.demoMode) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/quan-tri", "/api", "/gio-hang", "/dat-hang", "/tra-cuu"] },
    sitemap: site.siteUrl ? `${site.siteUrl}/sitemap.xml` : undefined,
  };
}
