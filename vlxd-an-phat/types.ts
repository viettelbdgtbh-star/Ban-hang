export type QuoteStatus = "moi" | "dang-xu-ly" | "da-bao-gia" | "hoan-tat" | "huy";
export type OrderStatus = "cho-bao-gia" | "cho-xac-nhan" | "da-xac-nhan" | "dang-giao" | "hoan-tat" | "huy";

export const QUOTE_STATUS_LABEL: Record<QuoteStatus, string> = {
  moi: "Đã tiếp nhận – chờ xử lý",
  "dang-xu-ly": "Đang xử lý",
  "da-bao-gia": "Đã gửi báo giá",
  "hoan-tat": "Hoàn tất",
  huy: "Đã hủy",
};

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  "cho-bao-gia": "Chờ xác nhận báo giá",
  "cho-xac-nhan": "Chờ xác nhận đơn",
  "da-xac-nhan": "Đã xác nhận",
  "dang-giao": "Đang giao",
  "hoan-tat": "Hoàn tất",
  huy: "Đã hủy",
};

export type Contact = {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  customerType: "ca-nhan" | "nha-thau" | "doanh-nghiep" | "dai-ly";
};

export type LineItem = {
  productId?: string;
  sku?: string;
  name: string;
  quantity: number;
  unit: string;
  /** đơn giá do máy chủ tính lại từ catalog; null = chưa có giá */
  unitPrice?: number | null;
};

export type Attachment = { storedName: string; originalName: string; size: number; mime: string };

export type QuoteRecord = {
  kind: "quote";
  code: string;
  createdAt: string;
  status: QuoteStatus;
  contact: Contact;
  delivery: { province: string; address: string; expectedDate?: string };
  items: LineItem[];
  note?: string;
  attachment?: Attachment;
  history: { at: string; status: QuoteStatus; note?: string }[];
};

export type OrderRecord = {
  kind: "order";
  code: string;
  createdAt: string;
  status: OrderStatus;
  contact: Contact;
  delivery: { province: string; address: string; expectedDate?: string };
  items: LineItem[];
  /** tổng tạm tính các dòng có giá; null nếu chưa dòng nào có giá */
  subtotal: number | null;
  hasUnpricedItems: boolean;
  paymentMethod: "sau-xac-nhan";
  note?: string;
  history: { at: string; status: OrderStatus; note?: string }[];
};
