/**
 * CẤU HÌNH DOANH NGHIỆP
 * ---------------------------------------------------------------
 * Mọi thông tin dưới đây đang ở trạng thái CHƯA CẤU HÌNH (null).
 * Giao diện sẽ hiển thị "Đang cập nhật" và ẩn các nút Gọi / Zalo
 * cho tới khi điền thông tin chính thức. KHÔNG điền dữ liệu giả.
 */
export type SiteConfig = {
  brandName: string;
  brandShort: string;
  tagline: string;
  description: string;
  /** URL chính thức khi triển khai, ví dụ https://vlxdanphat.vn */
  siteUrl: string | null;
  legalName: string | null;
  taxCode: string | null;
  address: string | null;
  /** Hotline dạng hiển thị, ví dụ "0909 123 456" */
  hotline: string | null;
  /** Số Zalo (chỉ chữ số), ví dụ "0909123456" */
  zalo: string | null;
  email: string | null;
  workingHours: string | null;
  social: { facebook: string | null; youtube: string | null; tiktok: string | null };
  /** true = đang chạy chế độ demo: hiển thị nhãn demo trên form & dữ liệu */
  demoMode: boolean;
};

export const site: SiteConfig = {
  brandName: "VLXD AN PHÁT",
  brandShort: "An Phát",
  tagline: "Vật liệu chất lượng – Vững bền mọi công trình",
  description:
    "Giải pháp cung ứng vật liệu xây dựng dành cho nhà thầu, doanh nghiệp và khách hàng cá nhân: sắt thép, xi măng, cát đá, gạch, sơn chống thấm, thiết bị vệ sinh, vật tư điện nước.",
  siteUrl: null,
  legalName: null,
  taxCode: null,
  address: null,
  hotline: null,
  zalo: null,
  email: null,
  workingHours: null,
  social: { facebook: null, youtube: null, tiktok: null },
  demoMode: true,
};

export const PENDING = "Đang cập nhật";

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
export function zaloHref(phone: string) {
  return `https://zalo.me/${phone.replace(/\D/g, "")}`;
}
