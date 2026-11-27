import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { Checkout } from "./Checkout";

export const metadata: Metadata = { title: "Đặt hàng", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <PageHeader title="Đặt hàng" desc="Gửi yêu cầu đặt hàng – chúng tôi liên hệ xác nhận giá, phí vận chuyển và tiến độ trước khi chốt đơn." crumbs={[{ href: "/", label: "Trang chủ" }, { href: "/gio-hang", label: "Giỏ hàng" }, { label: "Đặt hàng" }]} />
      <div className="container py-8 lg:py-12"><Checkout /></div>
    </>
  );
}
