import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { CartView } from "./CartView";

export const metadata: Metadata = { title: "Giỏ hàng", robots: { index: false } };

export default function CartPage() {
  return (
    <>
      <PageHeader title="Giỏ hàng" crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Giỏ hàng" }]} />
      <div className="container py-8 lg:py-12"><CartView /></div>
    </>
  );
}
