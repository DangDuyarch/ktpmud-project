# Đối chiếu sơ đồ Draw.io — CampusShelf (173820_N26)

Thư mục này lưu toàn bộ **8 sơ đồ nguồn** dưới định dạng **draw.io XML không nén** (dễ diff trên GitHub, mở trực tiếp bằng [app.diagrams.net](https://app.diagrams.net), draw.io Desktop hoặc extension *Draw.io Integration* trong VS Code).

- **File gộp đầy đủ (8 tab đánh số `1.`–`8.`):** [`CampusShelf_N26.xml`](CampusShelf_N26.xml)
- **Manifest máy đọc:** [`diagram_manifest.json`](diagram_manifest.json)
- **Bản song song tại thư mục báo cáo:** [`../../report/diagrams/`](../../report/diagrams/)

## Danh sách 8 sơ đồ và đối chiếu với Báo cáo / Slide

| Tab | File XML lẻ | Tương ứng Report / Slide | Nội dung & ghi chú rà soát |
| :-: | --- | --- | --- |
| 01 | [`01_so_do_phan_cap_chuc_nang.xml`](01_so_do_phan_cap_chuc_nang.xml) | Hình 4.1 (Report tr. 27) / Slide 10 | Sơ đồ phân cấp chức năng gồm 6 nhóm chính (Quản lý tài khoản, Quản lý tài liệu, Tìm kiếm, Trao đổi, Quản lý hệ thống, Thông báo). |
| 02 | [`02_use_case_diagram.xml`](02_use_case_diagram.xml) | Hình 4.2 (Report tr. 29) / Slide 17 | Sơ đồ Use Case tổng quan với 2 tác nhân (Sinh viên, Admin), quan hệ `«include»` / `«extend»` và khung chú thích. |
| 03 | [`03_dfd_muc_0.xml`](03_dfd_muc_0.xml) | Hình 4.3 (Report tr. 31) / Slide 18 | Biểu đồ luồng dữ liệu mức 0 (ngữ cảnh). **Đã chỉnh sửa:** mũi tên nhãn *"Thông tin tài khoản / Thông tin tài liệu / Yêu cầu tìm kiếm / Yêu cầu trao đổi/tin nhắn"* ở ảnh gốc trỏ ngược sang trái về `Sinh viên`; bản XML sửa đúng chiều `Sinh viên → Hệ thống`. |
| 04 | [`04_dfd_muc_1.xml`](04_dfd_muc_1.xml) | Hình 4.4 (Report tr. 32) / Slide 19 | Biểu đồ luồng dữ liệu mức 1 (5 tiến trình, 5 kho D1–D5, module AI, Sinh viên, Admin). **Đã chỉnh sửa:** nhãn bị cụt *"Gợi ý tên tl"* viết rõ thành *"Gợi ý tên tài liệu"*, đường `Sinh viên → D5` đi phía dưới để tránh cắt qua tiến trình 5. |
| 05 | [`05_c4_level_1_context.xml`](05_c4_level_1_context.xml) | Hình 6.1.1 (Report tr. 40) / Slide 22 | C4 mức C1 — System Context (Sinh viên, Admin, CampusShelf MVP, Gemini API tùy chọn, Render, dịch vụ ping). |
| 06 | [`06_c4_level_2_container.xml`](06_c4_level_2_container.xml) | Hình 6.1.2 (Report tr. 42) / Slide 23 | C4 mức C2 — Container cho **bản MVP thực tế** (Web SPA HTML/CSS/JS, API Server Node.js/Express, SQLite WAL, `/uploads`, Gemini API, dịch vụ ping). |
| 07 | [`07_erd.xml`](07_erd.xml) | Hình 6.2.2 (Report tr. 45) / Slide 25 | Sơ đồ ERD 8 thực thể khái niệm (Crow's Foot notation). *Lưu ý:* đối chiếu sự khác biệt với 11 bảng SQLite thực tế trong `src/server.js` tại [`../xuat-sac/erd-verify.md`](../xuat-sac/erd-verify.md). |
| 08 | [`08_c4_level_3_component.xml`](08_c4_level_3_component.xml) | Bổ sung theo chuẩn Xuất sắc | C4 mức C3 — Component Diagram bên trong container `API Server` (`src/server.js`): 9 component thực tế, Middleware/Upload, DAL SQLite và AI Adapter. |

## Ghi chú phân định phạm vi

- Hai sơ đồ C4 (`05`, `06`) phản ánh **kiến trúc MVP thực tế đang triển khai trên Render**. Các thành phần định hướng mở rộng (Flutter, API Gateway, Microservices, PostgreSQL, Redis, RabbitMQ) được mô tả tách riêng ở Mục 6.1.3 Báo cáo PDF và [`../adr/README.md`](../adr/README.md).
- Tất cả 8 tệp XML đã được kiểm tra tự động (XML hợp lệ `<mxfile>`, không trùng ID, không lỗi tham chiếu `source`/`target`/`parent`, không chồng lấn khối, cột bảng ERD căn khít viền). Nên mở kiểm tra trực quan một lượt bằng draw.io nếu chỉnh sửa thêm vị trí nhãn mũi tên.
