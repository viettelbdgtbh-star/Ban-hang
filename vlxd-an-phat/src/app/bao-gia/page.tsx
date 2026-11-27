import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui";
import { QuoteForm } from "./QuoteForm";

export const metadata: Metadata = {
  title: "Yêu cầu báo giá",
  description: "Gửi danh sách vật tư, số lượng và địa điểm giao để nhận báo giá vật liệu xây dựng.",
};

export default function QuotePage() {
  return (
    <>
      <PageHeader title="Yêu cầu báo giá" desc="Gửi một lần cho nhiều mặt hàng. Sau khi gửi thành công, hệ thống cấp mã yêu cầu để quý khách tra cứu trạng thái." crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Yêu cầu báo giá" }]} />
      <div className="container py-8 lg:py-12">
        <Suspense><QuoteForm /></Suspense>
      </div>
    </>
  );
}
