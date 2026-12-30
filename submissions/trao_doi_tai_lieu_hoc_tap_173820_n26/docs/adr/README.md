# C4 và nhật ký quyết định kiến trúc (ADR) — CampusShelf (173820_N26)

**Ngày tổng hợp:** 30/12/2026  
**Nguồn đối chiếu:** [`../../src/server.js`](../../src/server.js), [`../../src/public/`](../../src/public/), [`../../report/C4_MODEL.md`](../../report/C4_MODEL.md), [`../../N26_Danh_Gia_Cuoi_ky.md`](../../N26_Danh_Gia_Cuoi_ky.md).

## 1. Vị trí minh chứng C4

| Mức | Phạm vi | Minh chứng |
| --- | --- | --- |
| **C1 — System Context** | Sinh viên, Admin, hệ thống CampusShelf, Gemini API (tùy chọn), nền tảng Render và dịch vụ ping | [`../diagrams/05_c4_level_1_context.xml`](../diagrams/05_c4_level_1_context.xml) · [`CampusShelf_N26.xml`](../diagrams/CampusShelf_N26.xml) (tab 5) · Report Hình 6.1.1 (tr. 40) |
| **C2 — Container (MVP thực tế)** | Web SPA (`HTML/CSS/JS`), API Server (`Node.js/Express`), `SQLite WAL` (`better-sqlite3`), kho ảnh cục bộ `/uploads`, Gemini API, dịch vụ ping | [`../diagrams/06_c4_level_2_container.xml`](../diagrams/06_c4_level_2_container.xml) · [`CampusShelf_N26.xml`](../diagrams/CampusShelf_N26.xml) (tab 6) · Report Hình 6.1.2 (tr. 42) |
| **C3 — Component (API Server)** | 9 component bên trong `src/server.js`: Middleware/Upload, Auth & RBAC, Admin & Report, Listings & Search, Wanted Requests, Exchange/Meeting/Review, Chat/Notify/SSE Hub, SQLite DAL, AI Adapter & Fallback | [`../diagrams/08_c4_level_3_component.xml`](../diagrams/08_c4_level_3_component.xml) · [`CampusShelf_N26.xml`](../diagrams/CampusShelf_N26.xml) (tab 8) |
| **C2 — Kiến trúc đích (mở rộng)** | Đề xuất dài hạn: Flutter, API Gateway, 3 Microservices, PostgreSQL, Redis, RabbitMQ, Cloudinary, SMTP | [`../../report/C4_MODEL.md`](../../report/C4_MODEL.md) · Report PDF mục 6.1.3 (tr. 42–44) — **chưa triển khai trong MVP** |

---

## 2. Danh mục 5 quyết định kiến trúc (ADR)

| ID | Quyết định | Trạng thái |
| --- | --- | --- |
| [ADR-001](#adr-001) | Đơn giản hóa từ Microservices sang **Modular Monolith** (`Express` + `SQLite WAL`) cho MVP | Đã áp dụng (`src/server.js`) |
| [ADR-002](#adr-002) | Loại trừ thanh toán trung gian, vận chuyển liên tỉnh và E-book khỏi phạm vi MVP | Đã áp dụng (SRS & code) |
| [ADR-003](#adr-003) | Dùng **Server-Sent Events (SSE)** thay cho WebSocket/Socket.io cho chat & thông báo realtime | Đã áp dụng (`GET /api/stream`) |
| [ADR-004](#adr-004) | Tích hợp **Gemini API dạng tùy chọn** kèm cơ chế fallback nhập tay / so khớp từ khóa | Đã áp dụng (`GEMINI_API_KEY`) |
| [ADR-005](#adr-005) | Dùng **dịch vụ ping định kỳ** giảm spin-down trên Render Free (ghi nhận rõ giới hạn ổ đĩa tạm) | Đang vận hành (giải pháp tạm) |

---

### ADR-001
**Chọn kiến trúc Modular Monolith (`Node.js/Express` + `SQLite WAL`) thay cho Microservices trong MVP**
- **Bối cảnh:** Sơ đồ thiết kế ban đầu đề xuất ReactJS, Flutter, API Gateway, 3 microservices (`Auth`, `Book & AI`, `Trade & Chat`), PostgreSQL, Redis và RabbitMQ. Nhóm gồm 3 sinh viên trong 15 tuần và triển khai trên gói miễn phí Render.
- **Phương án cân nhắc:** (A) Triển khai đủ cụm Microservices/Docker; (B) Gộp một khối Modular Monolith Node.js + Express + `better-sqlite3` (chế độ WAL) và phục vụ giao diện HTML/CSS/JS thuần trực tiếp từ `src/public/`.
- **Quyết định:** Chọn phương án **(B)** để đảm bảo hoàn thành toàn bộ luồng nghiệp vụ, chạy test 1 lệnh (`npm test`), không cần Docker.
- **Hệ quả & giới hạn:** Giảm đáng kể độ phức tạp triển khai/gỡ lỗi. Đánh đổi: chưa mở rộng ngang nhiều instance, dữ liệu SQLite cục bộ không bền vững trên gói Render Free; khi mở rộng cần chuyển PostgreSQL + tách dịch vụ theo lộ trình C4 mục 6.1.3.
- **Bằng chứng:** [`../../src/server.js`](../../src/server.js), [`../../src/package.json`](../../src/package.json), [`../../N26_Danh_Gia_Cuoi_ky.md`](../../N26_Danh_Gia_Cuoi_ky.md) (Câu 3, L78–L84).

### ADR-002
**Loại trừ cổng thanh toán, vận chuyển liên tỉnh và đọc PDF/E-book khỏi phạm vi**
- **Bối cảnh:** Đề tài tập trung vào tài liệu bản cứng giữa sinh viên cùng khuôn viên (ĐHBK Hà Nội), nơi người dùng tự gặp trực tiếp tại các điểm mốc (Thư viện Tạ Quang Bửu, Nhà D3, Cổng Parabol, KTX).
- **Phương án cân nhắc:** (A) Xây như sàn TMĐT đầy đủ (giỏ hàng, cổng thanh toán, GHN/ViettelPost); (B) Chỉ số hóa khâu đăng tin, tìm kiếm, nhắn tin hẹn gặp và đánh giá uy tín.
- **Quyết định:** Chọn **(B)**. Mọi giao dịch tiền mặt/chuyển khoản do hai bên tự thỏa thuận khi bàn giao; AI chỉ trích xuất metadata bìa sách, không lưu hay phát tán file sách bản quyền.
- **Hệ quả:** Giảm rủi ro pháp lý về bản quyền và tài chính, giữ phạm vi MVP bám sát nhu cầu khảo sát (`n = 18`).
- **Bằng chứng:** Báo cáo PDF mục 2.1 (tr. 7–8), [`../../AI_USAGE.md`](../../AI_USAGE.md) (L30, L32).

### ADR-003
**Dùng Server-Sent Events (SSE) thay cho Socket.io cho chat & thông báo một chiều từ server**
- **Bối cảnh:** Hệ thống cần đẩy tin nhắn mới, trạng thái trao đổi và thông báo tức thời tới trình duyệt trên nền Express thuần không dùng Redis adapter.
- **Phương án cân nhắc:** (A) Socket.io / WebSocket hai chiều; (B) Gửi tin bằng `POST /api/messages/:key` (REST) và đẩy sự kiện server → client bằng SSE (`GET /api/stream`, kèm heartbeat `: ping` mỗi 25s).
- **Quyết định:** Chọn **(B)** để tránh thêm phụ thuộc thư viện và đơn giản hóa kiểm soát CORS/proxy trên Render.
- **Hệ quả & giới hạn:** Gọn nhẹ, dễ test xác thực mở kênh (`T35`). Đánh đổi: phía trình duyệt dùng `EventSource` không gửi được header `Authorization`, nên hiện đang truyền token qua query string (`?token=...`, L783 `src/server.js`) — cần cải tiến sang cookie `HttpOnly` hoặc vé tạm thời (one-time ticket) ở giai đoạn sau MVP.
- **Bằng chứng:** [`../../src/server.js`](../../src/server.js) (L782–L791), [`../../src/public/app.js`](../../src/public/app.js) (L70).

### ADR-004
**Tích hợp Gemini API dạng tùy chọn kèm cơ chế dự phòng (graceful fallback)**
- **Bối cảnh:** Chức năng AI OCR ảnh bìa và gợi ý tài liệu theo đề cương phụ thuộc dịch vụ bên ngoài (`GEMINI_API_KEY`), có thể lỗi mạng, hết hạn mức hoặc chạy ở môi trường chấm bài không có key.
- **Phương án cân nhắc:** (A) Bắt buộc cấu hình AI mới đăng/tìm được sách; (B) Để AI là lớp tăng cường tùy chọn: khi thiếu key, OCR trả `503` để user nhập tay, còn gợi ý đề cương tự động chuyển sang so khớp từ khóa tiếng Việt (`ai: false`).
- **Quyết định:** Chọn **(B)**; đồng thời không gửi mật khẩu hay token phiên sang Gemini, giới hạn ảnh ≤ 5 MB, đề cương ≤ 6.000 ký tự, timeout 60s, rate limit riêng (`30` lượt/giờ OCR, `40` lượt/giờ gợi ý).
- **Hệ quả:** Bộ test API chạy ổn định offline; người dùng luôn được kiểm tra/chỉnh sửa dữ liệu AI trước khi lưu.
- **Bằng chứng:** [`../../src/server.js`](../../src/server.js) (L890–L955), [`../../src/test/api.test.js`](../../src/test/api.test.js) (L510–L520), [`../../report/AI_REPORT.md`](../../report/AI_REPORT.md).

### ADR-005
**Sử dụng dịch vụ ping định kỳ (`UptimeRobot`/`Cron-job.org`) giảm spin-down trên Render Free**
- **Bối cảnh:** Render Free tự động đưa web service vào trạng thái ngủ (spin-down) sau 15 phút không có truy cập, gây độ trễ khởi động lại (cold start).
- **Phương án cân nhắc:** (A) Nâng cấp gói trả phí có persistent disk; (B) Giữ gói miễn phí phục vụ đồ án và cấu hình HTTP GET định kỳ mỗi 10 phút tới `/api/health`.
- **Quyết định:** Chọn **(B)** trong phạm vi bài tập lớn.
- **Hệ quả & giới hạn:** **Không** bảo đảm uptime 24/7 và **không** khắc phục được rủi ro mất SQLite / `/uploads` khi redeploy/restart trên ổ đĩa tạm. Hướng khắc phục chuẩn sau Tuần 15 là chuyển PostgreSQL + Object Storage (S3/Cloudinary) + backup định kỳ.
- **Bằng chứng:** [`../../N26_Danh_Gia_Cuoi_ky.md`](../../N26_Danh_Gia_Cuoi_ky.md) (Câu 3, L86–L90), [`../xuat-sac/observability.md`](../xuat-sac/observability.md).
