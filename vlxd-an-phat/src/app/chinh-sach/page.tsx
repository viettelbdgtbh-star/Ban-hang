import type { Metadata } from "next";
import { DemoBadge, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Chính sách & điều khoản" };

const SECTIONS = [
  { id: "giao-hang", t: "Chính sách giao hàng" },
  { id: "doi-tra", t: "Chính sách đổi trả" },
  { id: "thanh-toan", t: "Chính sách thanh toán" },
  { id: "bao-mat", t: "Chính sách bảo mật thông tin" },
  { id: "dieu-khoan", t: "Điều khoản sử dụng" },
];

export default function PolicyPage() {
  return (
    <>
      <PageHeader title="Chính sách & điều khoản" crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Chính sách" }]} />
      <div className="container max-w-3xl space-y-8 py-10">
        <div className="rounded-md bg-warn-50 p-4 text-sm text-warn-700">
          <strong>Chưa ban hành.</strong> Nội dung chính sách cần được doanh nghiệp soạn và rà soát pháp lý trước khi website hoạt động chính thức. Các mục dưới đây là khung trống để bổ sung.
        </div>
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-40 rounded-lg border border-line p-6">
            <h2 className="text-xl font-bold">{s.t}</h2>
            <div className="mt-3"><DemoBadge>Đang cập nhật</DemoBadge></div>
            {s.id === "bao-mat" && <p className="mt-3 text-sm text-ink-muted">Hiện tại, website chỉ thu thập thông tin quý khách nhập vào form (họ tên, số điện thoại, email, địa chỉ giao hàng, tệp đính kèm) để phản hồi yêu cầu báo giá/đặt hàng.</p>}
            {s.id === "thanh-toan" && <p className="mt-3 text-sm text-ink-muted">Website chưa thu tiền trực tuyến. Phương thức thanh toán được thống nhất khi xác nhận đơn.</p>}
          </section>
        ))}
      </div>
    </>
  );
}
