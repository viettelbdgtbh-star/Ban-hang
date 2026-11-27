# VLXD AN PHÁT – Website thương mại vật liệu xây dựng

Website giới thiệu sản phẩm + **yêu cầu báo giá** + **đặt hàng trực tuyến** cho doanh nghiệp phân phối vật liệu xây dựng (tên thương hiệu tạm).
Next.js 15 (App Router) · TypeScript · Tailwind CSS · Zod · lưu trữ demo bằng tệp JSON.

> ⚠️ **Bản demo.** Sản phẩm, dự án là dữ liệu minh họa (có nhãn). Thông tin doanh nghiệp (hotline, địa chỉ, pháp nhân…) đang để trống ở `src/config/site.ts`. Chưa có thanh toán, kho vận, email/Zalo thông báo.

## 1. Chạy thử

Yêu cầu: **Node.js ≥ 20** (đã kiểm thử với Node 22).

```bash
npm install
cp .env.example .env.local      # đặt ADMIN_PASSWORD (≥ 8 ký tự) để mở trang /quan-tri
npm run build
npm start                       # http://localhost:3000
# hoặc chế độ phát triển:
npm run dev
```

Dữ liệu yêu cầu báo giá / đơn hàng lưu tại `data/quotes.json`, `data/orders.json`, tệp đính kèm tại `data/uploads/` (đổi bằng biến `DATA_DIR`).

### Kiểm thử tự động (E2E)

```bash
npm start &                                   # máy chủ phải đang chạy
BASE=http://localhost:3000 ADMIN_PASSWORD=... node scripts/e2e.cjs
```
Cần Playwright (`npm i -D playwright && npx playwright install chromium`). Kết quả ghi vào `docs/e2e-result.json`, ảnh chụp vào `docs/screenshots/`.
Lưu ý: giới hạn 5 yêu cầu lưu thành công / 10 phút / IP – chạy E2E quá 2 lần liên tiếp cần khởi động lại máy chủ.

## 2. Cấu hình doanh nghiệp

| Việc cần làm | Tệp |
|---|---|
| Tên, hotline, Zalo, email, địa chỉ, MST, mạng xã hội, URL | `src/config/site.ts` |
| Tắt chế độ demo (bỏ nhãn demo, cho phép Google index) | `site.demoMode = false` + đặt `siteUrl` |
| Danh mục, sản phẩm, giá | `src/data/catalog.ts` (`price: null` = "Liên hệ báo giá") |
| Dự án/công trình | `src/data/projects.ts` |
| Màu sắc, bo góc (design tokens) | `tailwind.config.ts` |
| Nội dung chính sách | `src/app/chinh-sach/page.tsx` |

Nút **Gọi** / **Zalo** trên thanh dưới màn hình mobile và footer **tự xuất hiện** khi điền `hotline` / `zalo`; khi trống sẽ ẩn (không có nút giả).

## 3. Cấu trúc

```
src/
  app/
    page.tsx                 Trang chủ (hero, danh mục, SP nổi bật, quy trình báo giá, giới thiệu, dự án, FAQ)
    san-pham/                Danh sách + tìm kiếm/lọc/sắp xếp (hoạt động cả khi tắt JS), chi tiết SP
    bao-gia/                 Form yêu cầu báo giá nhiều dòng + tải tệp
    gio-hang/, dat-hang/     Giỏ hàng → Thông tin giao hàng → Xác nhận
    tra-cuu/                 Tra cứu trạng thái bằng mã + SĐT
    quan-tri/                Quản trị tối giản: xem & cập nhật trạng thái (mật khẩu ADMIN_PASSWORD)
    api/quotes|orders|lookup Route handler: xác thực Zod phía máy chủ, chống spam, lưu dữ liệu
  components/                Header, Footer, ProductCard, form dùng chung, icon, minh họa SVG
  config/site.ts             Cấu hình doanh nghiệp
  data/                      Catalog & dự án (dữ liệu minh họa)
  lib/                       store (lưu trữ), validation (Zod), antispam, admin-auth, types
```

## 4. Bảo mật đã áp dụng
- Xác thực toàn bộ đầu vào phía máy chủ (Zod), chuẩn hóa số điện thoại VN, giới hạn độ dài, số dòng.
- Giá & tên sản phẩm trong đơn **do máy chủ tra lại từ catalog**, không tin dữ liệu trình duyệt.
- Chống spam: honeypot, thời gian điền tối thiểu 3 giây, giới hạn tần suất theo IP, chặn body quá lớn.
- Tệp đính kèm: whitelist phần mở rộng, kiểm tra magic bytes, ≤ 5MB, đổi tên ngẫu nhiên, lưu ngoài thư mục public.
- Tra cứu yêu cầu cần đúng **mã + số điện thoại**; giới hạn 15 lượt/phút/IP.
- Quản trị: cookie HttpOnly ký HMAC, so sánh thời gian hằng; tắt hẳn khi chưa đặt mật khẩu.
- Header bảo mật cơ bản; `robots` chặn index khi ở chế độ demo.

## 5. Đưa lên production (chưa thực hiện – cần phê duyệt)
1. Thay `src/lib/store.ts` bằng CSDL (PostgreSQL/MySQL; giữ nguyên chữ ký hàm). **Không** dùng lưu tệp JSON trên Vercel/Netlify (ổ đĩa không bền).
2. Kết nối thông báo cho nhân viên (email SMTP/Resend, Zalo OA, Telegram…) sau `insert()` trong `api/quotes`, `api/orders`.
3. Rate-limit dùng Redis khi chạy nhiều instance; thêm CAPTCHA (Cloudflare Turnstile) nếu bị spam.
4. Lưu tệp đính kèm lên object storage (S3/R2) và quét virus.
5. Thay hệ quản trị tối giản bằng tài khoản thật (Auth.js/SSO), phân quyền.
6. Đặt giới hạn kích thước request ở reverse proxy (Nginx `client_max_body_size 6m`).
7. Ảnh sản phẩm thật → dùng `next/image` và bật lại tối ưu ảnh trong `next.config.mjs`.
8. Ban hành chính sách (giao hàng, đổi trả, bảo mật) và thông tin pháp nhân trước khi mở công khai.
