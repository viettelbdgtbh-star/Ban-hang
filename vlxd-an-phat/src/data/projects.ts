/**
 * DỰ ÁN / CÔNG TRÌNH — DỮ LIỆU MINH HỌA
 * Chưa có dự án thực tế. Các mục dưới đây chỉ là khung nội dung mẫu,
 * luôn được hiển thị kèm nhãn "Minh họa". Thay bằng dự án thật khi có.
 */
export type Project = {
  id: string;
  title: string;
  type: string;
  location: string | null;
  year: string | null;
  materials: string[];
  description: string;
  sample: boolean;
};

export const projects: Project[] = [
  { id: "p1", title: "Nhà phố 4 tầng (mẫu)", type: "Nhà ở dân dụng", location: null, year: null,
    materials: ["Thép cây CB300-V", "Xi măng PCB40", "Gạch ống", "Cát đá"],
    description: "Khung minh họa cách trình bày một công trình nhà phố: phần thô, vật tư cung ứng theo giai đoạn.", sample: true },
  { id: "p2", title: "Nhà xưởng khung thép (mẫu)", type: "Công nghiệp", location: null, year: null,
    materials: ["Thép hộp mạ kẽm", "Bê tông nền", "Sơn chống gỉ"],
    description: "Khung minh họa cho dự án công nghiệp: khối lượng lớn, giao theo tiến độ.", sample: true },
  { id: "p3", title: "Hoàn thiện căn hộ (mẫu)", type: "Hoàn thiện nội thất", location: null, year: null,
    materials: ["Gạch porcelain 60x60", "Thiết bị vệ sinh", "Tấm thạch cao", "Sơn nội thất"],
    description: "Khung minh họa cho gói vật tư hoàn thiện trọn bộ.", sample: true },
];
