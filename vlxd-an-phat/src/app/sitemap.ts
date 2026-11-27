import type { MetadataRoute } from "next";
import { categories, products } from "@/data/catalog";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.siteUrl ?? "http://localhost:3000";
  const pages = ["", "/san-pham", "/bao-gia", "/gioi-thieu", "/du-an", "/lien-he", "/chinh-sach"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const })),
    ...categories.map((c) => ({ url: `${base}/san-pham?danh-muc=${c.slug}` })),
    ...products.map((p) => ({ url: `${base}/san-pham/${p.slug}` })),
  ];
}
