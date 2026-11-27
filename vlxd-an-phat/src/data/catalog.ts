/**
 * DANH MỤC & SẢN PHẨM — DỮ LIỆU MINH HỌA
 * ---------------------------------------------------------------
 * Toàn bộ sản phẩm dưới đây là dữ liệu mẫu để dựng giao diện.
 * - price = null  → hiển thị "Liên hệ báo giá" (chưa có giá thật).
 * - brand = null  → chưa xác nhận nhà sản xuất/nhà cung cấp.
 * Khi có dữ liệu thật: thay file này bằng nguồn CMS/DB, giữ nguyên type Product.
 */
export type CategorySlug =
  | "sat-thep"
  | "xi-mang"
  | "cat-da-soi"
  | "gach"
  | "son-chong-tham"
  | "thiet-bi-ve-sinh"
  | "dien-nuoc"
  | "hoan-thien";

export type Category = { slug: CategorySlug; name: string; short: string; description: string };

export type Product = {
  id: string;
  sku: string;
  slug: string;
  name: string;
  category: CategorySlug;
  brand: string | null;
  spec: string;
  unit: string;
  /** Giá VNĐ / đơn vị. null = chưa có giá thật */
  price: number | null;
  minOrder?: number;
  summary: string;
  attributes: { label: string; value: string }[];
  featured?: boolean;
  /** true = dữ liệu minh họa */
  sample: boolean;
};

export const categories: Category[] = [
  { slug: "sat-thep", name: "Sắt thép xây dựng", short: "Sắt thép", description: "Thép cây, thép cuộn, thép hình, lưới thép, phụ kiện." },
  { slug: "xi-mang", name: "Xi măng", short: "Xi măng", description: "Xi măng PCB30, PCB40, xi măng trắng, vữa khô trộn sẵn." },
  { slug: "cat-da-soi", name: "Cát, đá, sỏi", short: "Cát đá", description: "Cát xây, cát vàng bê tông, đá 1x2, đá 4x6, đá mi." },
  { slug: "gach", name: "Gạch xây & gạch ốp lát", short: "Gạch", description: "Gạch đặc, gạch ống, gạch không nung, gạch ốp lát porcelain/ceramic." },
  { slug: "son-chong-tham", name: "Sơn & chống thấm", short: "Sơn", description: "Sơn nội/ngoại thất, sơn lót, bột trét, vật liệu chống thấm." },
  { slug: "thiet-bi-ve-sinh", name: "Thiết bị vệ sinh", short: "Vệ sinh", description: "Bồn cầu, lavabo, sen vòi, phụ kiện phòng tắm." },
  { slug: "dien-nuoc", name: "Vật tư điện nước", short: "Điện nước", description: "Ống nhựa, phụ kiện ống, dây cáp điện, thiết bị đóng cắt." },
  { slug: "hoan-thien", name: "Vật liệu hoàn thiện", short: "Hoàn thiện", description: "Tấm thạch cao, khung trần, keo dán gạch, ke ron." },
];

const p = (x: Omit<Product, "sample" | "slug"> & { slug?: string }): Product => ({
  ...x,
  slug: x.slug ?? x.sku.toLowerCase(),
  sample: true,
});

export const products: Product[] = [
  // Sắt thép
  p({ id: "1", sku: "ST-D10-CB300", name: "Thép cây vằn D10 CB300-V", category: "sat-thep", brand: null, spec: "Ø10mm · dài 11,7m", unit: "cây", price: null, minOrder: 50, featured: true,
    summary: "Thép thanh vằn dùng cho sàn, dầm, cột nhà dân dụng và công trình vừa.",
    attributes: [{ label: "Mác thép", value: "CB300-V" }, { label: "Đường kính", value: "10 mm" }, { label: "Chiều dài", value: "11,7 m" }, { label: "Tiêu chuẩn", value: "TCVN 1651-2 (tham khảo)" }] }),
  p({ id: "2", sku: "ST-D16-CB400", name: "Thép cây vằn D16 CB400-V", category: "sat-thep", brand: null, spec: "Ø16mm · dài 11,7m", unit: "cây", price: null, minOrder: 30,
    summary: "Thép chịu lực cho cột, dầm chính, móng.",
    attributes: [{ label: "Mác thép", value: "CB400-V" }, { label: "Đường kính", value: "16 mm" }, { label: "Chiều dài", value: "11,7 m" }] }),
  p({ id: "3", sku: "ST-CUON-D6", name: "Thép cuộn Ø6 CB240-T", category: "sat-thep", brand: null, spec: "Ø6mm · cuộn", unit: "kg", price: null, minOrder: 500,
    summary: "Thép cuộn trơn làm đai, lưới sàn.",
    attributes: [{ label: "Mác thép", value: "CB240-T" }, { label: "Đường kính", value: "6 mm" }] }),
  p({ id: "4", sku: "ST-HOP-40x80", name: "Thép hộp mạ kẽm 40x80", category: "sat-thep", brand: null, spec: "40x80mm · dày 1,4mm · 6m", unit: "cây", price: null,
    summary: "Thép hộp chữ nhật mạ kẽm cho khung mái, cổng, nhà tiền chế.",
    attributes: [{ label: "Kích thước", value: "40 x 80 mm" }, { label: "Độ dày", value: "1,4 mm" }, { label: "Chiều dài", value: "6 m" }] }),
  // Xi măng
  p({ id: "5", sku: "XM-PCB40-50", name: "Xi măng PCB40 bao 50kg", category: "xi-mang", brand: null, spec: "Bao 50kg", unit: "bao", price: null, minOrder: 20, featured: true,
    summary: "Xi măng Portland hỗn hợp cho bê tông, đổ móng, sàn, cột.",
    attributes: [{ label: "Chủng loại", value: "PCB40" }, { label: "Quy cách", value: "Bao 50 kg" }] }),
  p({ id: "6", sku: "XM-PCB30-50", name: "Xi măng PCB30 bao 50kg", category: "xi-mang", brand: null, spec: "Bao 50kg", unit: "bao", price: null, minOrder: 20,
    summary: "Phù hợp xây tô, trát tường, công trình dân dụng.",
    attributes: [{ label: "Chủng loại", value: "PCB30" }, { label: "Quy cách", value: "Bao 50 kg" }] }),
  p({ id: "7", sku: "XM-VUA-KHO-40", name: "Vữa khô trộn sẵn xây tô", category: "xi-mang", brand: null, spec: "Bao 40kg", unit: "bao", price: null,
    summary: "Vữa trộn sẵn, chỉ cần thêm nước, giảm hao hụt tại công trường.",
    attributes: [{ label: "Quy cách", value: "Bao 40 kg" }, { label: "Ứng dụng", value: "Xây, tô tường" }] }),
  // Cát đá
  p({ id: "8", sku: "CD-CAT-VANG-BT", name: "Cát vàng bê tông", category: "cat-da-soi", brand: null, spec: "Hạt to, đã sàng", unit: "m³", price: null, minOrder: 5, featured: true,
    summary: "Cát hạt to dùng trộn bê tông, giao theo xe tại công trình.",
    attributes: [{ label: "Loại", value: "Cát vàng hạt to" }, { label: "Giao hàng", value: "Theo xe (khối)" }] }),
  p({ id: "9", sku: "CD-DA-1x2", name: "Đá xanh 1x2", category: "cat-da-soi", brand: null, spec: "Kích thước 10–20mm", unit: "m³", price: null, minOrder: 5,
    summary: "Đá dăm cho bê tông móng, sàn, cột.",
    attributes: [{ label: "Kích thước", value: "10–20 mm" }] }),
  p({ id: "10", sku: "CD-CAT-XAY", name: "Cát xây tô", category: "cat-da-soi", brand: null, spec: "Hạt mịn", unit: "m³", price: null, minOrder: 5,
    summary: "Cát hạt mịn cho xây gạch và tô trát.",
    attributes: [{ label: "Loại", value: "Cát hạt mịn" }] }),
  // Gạch
  p({ id: "11", sku: "GX-ONG-8x18", name: "Gạch ống 4 lỗ 8x8x18", category: "gach", brand: null, spec: "80x80x180mm", unit: "viên", price: null, minOrder: 1000, featured: true,
    summary: "Gạch đất nung 4 lỗ xây tường bao, tường ngăn.",
    attributes: [{ label: "Kích thước", value: "80 x 80 x 180 mm" }, { label: "Loại", value: "Gạch nung" }] }),
  p({ id: "12", sku: "GX-KN-BLOCK", name: "Gạch block không nung 390x190x190", category: "gach", brand: null, spec: "390x190x190mm", unit: "viên", price: null, minOrder: 200,
    summary: "Gạch bê tông không nung, thân thiện môi trường, thi công nhanh.",
    attributes: [{ label: "Kích thước", value: "390 x 190 x 190 mm" }] }),
  p({ id: "13", sku: "GOL-POR-60x60", name: "Gạch porcelain lát nền 60x60 men mờ", category: "gach", brand: null, spec: "600x600mm · 4 viên/thùng", unit: "m²", price: null, featured: true,
    summary: "Gạch lát nền porcelain, bề mặt men mờ chống trơn.",
    attributes: [{ label: "Kích thước", value: "600 x 600 mm" }, { label: "Bề mặt", value: "Men mờ" }, { label: "Đóng gói", value: "4 viên/thùng (1,44 m²)" }] }),
  // Sơn
  p({ id: "14", sku: "SN-NGOAI-18L", name: "Sơn ngoại thất bóng mờ", category: "son-chong-tham", brand: null, spec: "Thùng 18L", unit: "thùng", price: null, featured: true,
    summary: "Sơn phủ ngoại thất chống bám bẩn, bền màu.",
    attributes: [{ label: "Dung tích", value: "18 L" }, { label: "Định mức", value: "Theo thông số NSX" }] }),
  p({ id: "15", sku: "CT-2TP-20KG", name: "Chống thấm gốc xi măng 2 thành phần", category: "son-chong-tham", brand: null, spec: "Bộ 20kg", unit: "bộ", price: null,
    summary: "Chống thấm sàn mái, nhà vệ sinh, bể nước.",
    attributes: [{ label: "Quy cách", value: "Bộ 20 kg" }] }),
  p({ id: "16", sku: "SN-BOT-TRET-40", name: "Bột trét tường nội ngoại thất", category: "son-chong-tham", brand: null, spec: "Bao 40kg", unit: "bao", price: null,
    summary: "Tạo bề mặt phẳng mịn trước khi sơn.",
    attributes: [{ label: "Quy cách", value: "Bao 40 kg" }] }),
  // Thiết bị vệ sinh
  p({ id: "17", sku: "VS-BC-1KHOI", name: "Bồn cầu một khối xả nhấn", category: "thiet-bi-ve-sinh", brand: null, spec: "Tâm xả 300mm", unit: "bộ", price: null, featured: true,
    summary: "Bồn cầu một khối, nắp đóng êm, dễ vệ sinh.",
    attributes: [{ label: "Tâm xả", value: "300 mm" }, { label: "Kiểu xả", value: "Nhấn 2 chế độ" }] }),
  p({ id: "18", sku: "VS-LAVABO-DB", name: "Lavabo đặt bàn sứ trắng", category: "thiet-bi-ve-sinh", brand: null, spec: "500x400mm", unit: "cái", price: null,
    summary: "Chậu rửa đặt bàn kiểu dáng tối giản.",
    attributes: [{ label: "Kích thước", value: "500 x 400 mm" }] }),
  // Điện nước
  p({ id: "19", sku: "DN-PVC-D90", name: "Ống nhựa PVC D90 dày 2,9mm", category: "dien-nuoc", brand: null, spec: "D90 · dài 4m", unit: "cây", price: null, featured: true,
    summary: "Ống thoát nước cho nhà ở và công trình.",
    attributes: [{ label: "Đường kính", value: "90 mm" }, { label: "Độ dày", value: "2,9 mm" }, { label: "Chiều dài", value: "4 m" }] }),
  p({ id: "20", sku: "DN-PPR-D25", name: "Ống nhựa chịu nhiệt PPR D25 PN20", category: "dien-nuoc", brand: null, spec: "D25 · dài 4m", unit: "cây", price: null,
    summary: "Ống cấp nước nóng lạnh.",
    attributes: [{ label: "Đường kính", value: "25 mm" }, { label: "Áp lực", value: "PN20" }] }),
  p({ id: "21", sku: "DN-CAP-CV25", name: "Dây cáp điện CV 2,5mm²", category: "dien-nuoc", brand: null, spec: "Cuộn 100m", unit: "cuộn", price: null,
    summary: "Dây đơn lõi đồng cho mạch ổ cắm.",
    attributes: [{ label: "Tiết diện", value: "2,5 mm²" }, { label: "Quy cách", value: "Cuộn 100 m" }] }),
  // Hoàn thiện
  p({ id: "22", sku: "HT-THACHCAO-9", name: "Tấm thạch cao tiêu chuẩn 9mm", category: "hoan-thien", brand: null, spec: "1220x2440x9mm", unit: "tấm", price: null,
    summary: "Tấm thạch cao làm trần, vách ngăn nội thất.",
    attributes: [{ label: "Kích thước", value: "1220 x 2440 mm" }, { label: "Độ dày", value: "9 mm" }] }),
  p({ id: "23", sku: "HT-KEO-GACH-25", name: "Keo dán gạch gốc xi măng", category: "hoan-thien", brand: null, spec: "Bao 25kg", unit: "bao", price: null,
    summary: "Keo dán gạch ốp lát nội ngoại thất, thay vữa truyền thống.",
    attributes: [{ label: "Quy cách", value: "Bao 25 kg" }] }),
  p({ id: "24", sku: "HT-KHUNG-TRAN", name: "Khung trần chìm mạ kẽm", category: "hoan-thien", brand: null, spec: "Thanh 3,66m", unit: "thanh", price: null,
    summary: "Hệ khung xương cho trần thạch cao chìm.",
    attributes: [{ label: "Chiều dài", value: "3,66 m" }] }),
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const productBySlug = (slug: string) => products.find((x) => x.slug === slug);
export const productById = (id: string) => products.find((x) => x.id === id);

export const UNITS = ["cây", "kg", "tấn", "bao", "m³", "m²", "viên", "thùng", "bộ", "cái", "cuộn", "tấm", "thanh", "mét"] as const;

/** Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu */
export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

export type SortKey = "relevance" | "name-asc" | "name-desc" | "category";

export function searchProducts(opts: { q?: string; category?: string; sort?: SortKey }) {
  const q = normalize(opts.q ?? "");
  const terms = q.split(/\s+/).filter(Boolean);
  let list = products.filter((x) => !opts.category || x.category === opts.category);
  const scored = list.map((x) => {
    const hay = normalize(`${x.name} ${x.sku} ${x.spec} ${x.summary} ${categoryBySlug(x.category)?.name ?? ""}`);
    const name = normalize(x.name);
    let score = 0;
    for (const t of terms) {
      if (!hay.includes(t)) return { x, score: -1 };
      score += name.includes(t) ? 3 : 1;
      if (normalize(x.sku).includes(t)) score += 2;
    }
    return { x, score };
  });
  list = scored.filter((s) => s.score >= 0).sort((a, b) => b.score - a.score).map((s) => s.x);
  const sort = opts.sort ?? "relevance";
  if (sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "vi"));
  if (sort === "name-desc") list = [...list].sort((a, b) => b.name.localeCompare(a.name, "vi"));
  if (sort === "category") list = [...list].sort((a, b) => categories.findIndex((c) => c.slug === a.category) - categories.findIndex((c) => c.slug === b.category));
  return list;
}

export function formatVnd(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n);
}
