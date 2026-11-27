# Báo cáo bàn giao – Website VLXD AN PHÁT (bản demo)

Ngày: 27/11/2026 · Kết luận nghiệm thu: **PASS (phạm vi demo)** – xem mục 6 để biết các hạng mục cần kết nối thực tế.

## 1. Nghiên cứu UX (tóm tắt)

Đánh giá dựa trên kinh nghiệm chuyên môn về các mẫu UX phổ biến của The Home Depot, Lowe's, sàn/website VLXD Việt Nam và nền tảng B2B; không đưa số liệu lượng người dùng vì chưa kiểm chứng. Không sao chép giao diện hay tài sản của website nào.

| Tiêu chí | Điểm tốt nên học | Điểm yếu thường gặp (đặc biệt website VLXD VN) | Áp dụng cho An Phát |
|---|---|---|---|
| Danh mục | Mega-menu theo nhóm công việc, ảnh danh mục | Danh mục dài, lẫn tin tức | 8 nhóm rõ ràng, mega-menu desktop, lưới chip trên mobile |
| Tìm kiếm & lọc | Ô tìm kiếm lớn ở trung tâm header, lọc nhiều chiều | Tìm kiếm phải gõ đúng dấu, ít bộ lọc | Tìm không dấu, theo mã SP/quy cách; lọc danh mục + sắp xếp, chạy cả khi tắt JS |
| Trang chủ | Hero 1 thông điệp + CTA rõ, lối tắt danh mục | Banner quảng cáo dày đặc | Hero 2 CTA, dải giá trị, danh mục, SP nổi bật, quy trình |
| Báo giá | Kênh "Pro"/khách doanh nghiệp: báo giá theo khối lượng, gửi danh sách | Chỉ có nút "Liên hệ"/Zalo, không lưu yêu cầu | Danh sách báo giá nhiều dòng, tải bảng khối lượng, mã yêu cầu + tra cứu |
| Đặt hàng | Giỏ hàng → giao hàng → xác nhận | Đơn không phân biệt hàng có/không có giá | 3 bước; hàng chưa giá → trạng thái "Chờ xác nhận báo giá" |
| Chuyển đổi | CTA báo giá luôn trong tầm mắt | Nút nổi che nội dung | Nút Báo giá cố định ở header + thanh hành động đáy mobile |
| Mobile | Thao tác một tay, nút lớn | Bảng thông số tràn ngang | Vùng chạm ≥ 40–44px, thanh hành động đáy, kiểm tra không tràn ngang |

Tài liệu tham khảo định hướng B2B vật liệu xây dựng: [BigCommerce – Building materials buyer expectations](https://www.bigcommerce.com/blog/building-materials-ecommerce-buyer-expectations/), [OroCommerce – Ecommerce for construction & building materials](https://oroinc.com/b2b-ecommerce/blog/ecommerce-for-construction-and-building-materials/).

## 2. Kiến trúc thông tin

```
Trang chủ
├─ Sản phẩm (?q, ?danh-muc, ?sx) ─ Chi tiết sản phẩm (/san-pham/[mã])
├─ Yêu cầu báo giá ─ Thành công (mã BG-…)
├─ Giỏ hàng ─ Đặt hàng (thông tin → xác nhận) ─ Thành công (mã DH-…)
├─ Tra cứu yêu cầu
├─ Giới thiệu · Dự án · Liên hệ · Chính sách
└─ Quản trị (ẩn, cần mật khẩu)
```

## 3. Hệ thống thiết kế
Đã lưu thành artifact Design System "VLXD An Phát": màu `brand-600 #0A5CC2` (tin cậy), nền trắng/`surface-50`, một màu nhấn cam an toàn `accent-500 #F28C28` (chỉ cho hành động báo giá, chữ tối trên nền cam để đạt tương phản), font Be Vietnam Pro (tự host), lưới 4px, bo góc 6/10/16px, viền thay vì bóng.

## 4. Trạng thái chức năng

| Chức năng | Trạng thái |
|---|---|
| Trang chủ, giới thiệu, dự án, liên hệ, chính sách, 404 | ✅ Hoàn thành |
| Tìm kiếm không dấu, lọc danh mục, sắp xếp | ✅ Hoàn thành |
| Giỏ hàng, danh sách báo giá (lưu trên trình duyệt) | ✅ Hoàn thành |
| Form báo giá: nhiều dòng, vật tư tự do, tải tệp, xác thực máy chủ, mã yêu cầu | ✅ Hoàn thành – lưu **demo** (JSON) |
| Đặt hàng 3 bước, tách luồng hàng chưa có giá | ✅ Hoàn thành – lưu **demo**, không thu tiền |
| Tra cứu trạng thái (mã + SĐT) | ✅ Hoàn thành |
| Quản trị xem/cập nhật trạng thái | ✅ Tối giản – cần thay bằng hệ tài khoản thật |
| Chống spam, giới hạn tần suất, kiểm tra tệp | ✅ Mức cơ bản (bộ nhớ tiến trình) |
| SEO: metadata, sitemap, robots, JSON-LD sản phẩm | ✅ (chặn index khi demoMode) |
| Nút Gọi / Zalo | ⏸ Tự hiện khi cấu hình số chính thức |
| Sản phẩm, giá, ảnh thật; thông tin pháp nhân; chính sách | ⏸ Chờ doanh nghiệp cung cấp |
| Thông báo email/Zalo cho nhân viên, CSDL, thanh toán, kho vận | ❌ Cần kết nối thực tế |

## 5. Báo cáo kiểm thử
- **Build production:** thành công (Next.js 15.5.29), kiểm tra kiểu TypeScript không lỗi.
- **E2E Playwright: 37/37 PASS** (`docs/e2e-result.json`) – gồm CTA, tìm kiếm, lọc, sắp xếp, thêm giỏ/báo giá, lỗi xác thực, gửi báo giá có tệp và đối chiếu dữ liệu đã lưu thật, tra cứu đúng/sai, đặt hàng 3 bước, làm trống giỏ, quản trị (sai/đúng mật khẩu, cập nhật trạng thái), không tràn ngang trên 11 trang ở iPhone 13 và iPad, vùng chạm mobile, không lỗi JS.
- **API (curl):** từ chối honeypot, gửi quá nhanh, dữ liệu sai, sản phẩm giả mạo, tệp giả định dạng, body quá lớn; rate-limit trả 429.
- **Accessibility (axe-core, WCAG 2 A/AA):** 0 vi phạm trên 7 trang chính.
- **Hiệu năng:** First Load JS 102–135 kB/trang; font tự host 10 tệp woff2 (~190 kB tổng, tải theo unicode-range); trang sản phẩm tạo tĩnh.
- Ảnh chụp: `docs/screenshots/` (desktop, tablet, mobile).

## 6. Vấn đề còn tồn tại
1. Lưu trữ JSON chỉ phù hợp chạy thử / 1 máy chủ; mất dữ liệu nếu deploy serverless.
2. Chưa có thông báo cho nhân viên khi có yêu cầu mới (phải vào /quan-tri để xem).
3. Rate-limit trong bộ nhớ, reset khi khởi động lại; request không có `Content-Length` không bị chặn kích thước sớm → cần giới hạn ở reverse proxy.
4. `npm audit` còn 3 cảnh báo nằm trong phụ thuộc của Next 15 (postcss nội bộ lúc build, sharp cho tối ưu ảnh – đã tắt). Hết hẳn khi nâng lên Next 16 (thay đổi lớn, chưa thực hiện).
5. Hình ảnh là minh họa SVG hình học – cần ảnh công trình/sản phẩm thật để đạt cảm giác "doanh nghiệp quy mô".
6. Ô ngày dùng định dạng theo ngôn ngữ trình duyệt.
7. Chưa triển khai lên domain/production (theo yêu cầu – cần phê duyệt).
