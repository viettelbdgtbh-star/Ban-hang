import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui";
import { Lookup } from "./Lookup";

export const metadata: Metadata = { title: "Tra cứu yêu cầu", robots: { index: false } };

export default function LookupPage() {
  return (
    <>
      <PageHeader title="Tra cứu yêu cầu" desc="Nhập mã yêu cầu (BG-… hoặc DH-…) và số điện thoại đã dùng khi gửi." crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Tra cứu" }]} />
      <div className="container py-8 lg:py-12"><Suspense><Lookup /></Suspense></div>
    </>
  );
}
