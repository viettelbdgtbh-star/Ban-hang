import { z } from "zod";

// Thông báo lỗi mặc định bằng tiếng Việt
z.config({
  customError: (issue) => {
    if (issue.code === "invalid_type") {
      return issue.input === undefined || issue.input === null ? "Trường này là bắt buộc" : "Giá trị không hợp lệ";
    }
    return undefined; // giữ thông báo do schema định nghĩa
  },
});

const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const text = (max: number) => z.string().transform(clean).pipe(z.string().max(max, `Tối đa ${max} ký tự`));
const required = (max: number, msg: string) => z.string().transform(clean).pipe(z.string().min(1, msg).max(max, `Tối đa ${max} ký tự`));

/** Số điện thoại Việt Nam: di động 10 số hoặc cố định 02x (10–11 số), chấp nhận +84 */
export const phoneSchema = z
  .string()
  .transform((s) => s.replace(/[\s.\-()]/g, ""))
  .transform((s) => (s.startsWith("+84") ? "0" + s.slice(3) : s.startsWith("84") && s.length >= 11 ? "0" + s.slice(2) : s))
  .pipe(z.string().regex(/^0(3|5|7|8|9)\d{8}$|^02\d{8,9}$/, "Số điện thoại không hợp lệ"));

export const contactSchema = z.object({
  name: required(80, "Vui lòng nhập họ tên").pipe(z.string().min(2, "Họ tên quá ngắn")),
  phone: phoneSchema,
  email: z
    .string()
    .transform(clean)
    .pipe(z.union([z.literal(""), z.email("Email không hợp lệ").max(120)]))
    .optional()
    .transform((v) => v || undefined),
  company: text(120).optional().transform((v) => v || undefined),
  customerType: z.enum(["ca-nhan", "nha-thau", "doanh-nghiep", "dai-ly"], { error: "Chọn loại khách hàng" }),
});

export const deliverySchema = z.object({
  province: required(60, "Vui lòng chọn tỉnh/thành"),
  address: required(250, "Vui lòng nhập địa chỉ giao hàng").pipe(z.string().min(5, "Địa chỉ quá ngắn")),
  expectedDate: z
    .string()
    .optional()
    .transform((v) => v || undefined)
    .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), "Ngày không hợp lệ"),
});

export const lineItemSchema = z.object({
  productId: z.string().max(20).optional(),
  name: required(150, "Nhập tên vật tư"),
  quantity: z.coerce.number({ error: "Số lượng không hợp lệ" }).positive("Số lượng phải lớn hơn 0").max(1_000_000, "Số lượng quá lớn"),
  unit: required(20, "Chọn đơn vị"),
});

export const quoteSchema = z
  .object({
    contact: contactSchema,
    delivery: deliverySchema,
    items: z.array(lineItemSchema).max(50, "Tối đa 50 dòng vật tư"),
    note: text(2000).optional().transform((v) => v || undefined),
    hasAttachment: z.boolean().default(false),
  })
  .refine((d) => d.items.length > 0 || d.hasAttachment || (d.note && d.note.length >= 10), {
    message: "Thêm ít nhất một vật tư, tải lên danh sách vật tư, hoặc mô tả nhu cầu trong ghi chú",
    path: ["items"],
  });

export const orderSchema = z.object({
  contact: contactSchema,
  delivery: deliverySchema,
  items: z
    .array(z.object({ productId: z.string().min(1).max(20), quantity: z.coerce.number().positive().max(1_000_000) }))
    .min(1, "Giỏ hàng trống")
    .max(50),
  note: text(2000).optional().transform((v) => v || undefined),
  agree: z.literal(true, { error: "Vui lòng xác nhận điều khoản" }),
});

/** Gom lỗi zod thành map { "contact.phone": "..." } để hiển thị cạnh trường */
export function fieldErrors(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of err.issues) {
    const k = i.path.join(".");
    if (!out[k]) out[k] = i.message;
  }
  return out;
}

export const PROVINCES = [
  "An Giang", "Bắc Ninh", "Cà Mau", "Cao Bằng", "Cần Thơ", "Đà Nẵng", "Đắk Lắk", "Điện Biên", "Đồng Nai", "Đồng Tháp",
  "Gia Lai", "Hà Nội", "Hà Tĩnh", "Hải Phòng", "Huế", "Hưng Yên", "Khánh Hòa", "Lai Châu", "Lạng Sơn", "Lào Cai",
  "Lâm Đồng", "Nghệ An", "Ninh Bình", "Phú Thọ", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sơn La", "Tây Ninh",
  "Thái Nguyên", "Thanh Hóa", "TP. Hồ Chí Minh", "Tuyên Quang", "Vĩnh Long",
];
