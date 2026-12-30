# Ma trận RBAC & rà soát OWASP — CampusShelf (173820_N26)

Tổng hợp từ mã nguồn [`../../src/server.js`](../../src/server.js) (`requireAuth`/`requireAdmin` tại L332–L340), [`../../src/public/app.js`](../../src/public/app.js) và [`../../N26_Phan_Bien_Cuoi_ky.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/N26_Danh_Gia_Cuoi_ky.md). **Lưu ý:** Đây là rà soát tĩnh dựa trên mã nguồn và 35 API test — **không phải** báo cáo pentest hoặc chứng nhận bảo mật độc lập.

## 1. Ma trận RBAC theo nhóm endpoint (`43` API/SSE route × `3` vai trò)

| Nhóm endpoint (số route) | Khách (chưa đăng nhập) | Sinh viên (`student`) | Quản trị viên (`admin`) | Cơ chế kiểm tra |
| --- | :-: | :-: | :-: | --- |
| Công khai: `/api/health`, `/api/meta`, `/api/auth/demo-accounts`, `/api/users/:id/reviews` (4) | ✅ | ✅ | ✅ | Không yêu cầu token |
| Xác thực: `POST /api/auth/register`, `/resend`, `/verify`, `/login` (4) | ✅ (rate limit) | ✅ | ✅ | Rate limit trả HTTP `429` |
| `POST /api/auth/logout` (1) | ✅ (không làm gì nếu thiếu token) | ✅ (xóa session của chính mình) | ✅ | `DELETE FROM sessions WHERE token_hash=?` |
| Hồ sơ: `GET/PATCH /api/me`, `POST /api/me/password` (3) | ❌ `401` | ✅ (chỉ bản thân) | ✅ (chỉ bản thân) | `requireAuth` |
| Đọc công khai tùy chọn token: `GET /api/listings`, `/api/listings/:id`, `/api/requests`, `POST /api/ai/recommend` (4) | ✅ (chỉ tin công khai; `mine=1` → `401`) | ✅ (xem thêm bài ẩn của mình) | ✅ | Đọc token tùy chọn |
| Quản lý bài đăng: `POST /api/listings`, `PATCH/DELETE /api/listings/:id` (3) | ❌ `401` | ✅ (chỉ sửa/xóa bài do mình sở hữu) | ✅ (gỡ/khôi phục qua `/api/admin/*`) | `requireAuth` + kiểm `owner_id` |
| Nhu cầu tìm tài liệu: `POST /api/requests`, `PATCH /api/requests/:id` (2) | ❌ `401` | ✅ (chỉ đóng nhu cầu của mình) | ❌ (trừ chủ sở hữu) | `requireAuth` + kiểm `user_id` |
| Trao đổi & hẹn gặp: `POST/GET/PATCH /api/exchanges`, `/meetings` (5) | ❌ `401` | ✅ (chỉ người tham gia; chặn tự duyệt/tự gửi) | ❌ (không xem/can thiệp giao dịch người khác) | `requireAuth` + kiểm vai trò `owner`/`requester` |
| Chat & thông báo: `/api/conversations`, `/api/messages/:key`, `/api/unread`, `/api/notifications*` (7) | ❌ `401` | ✅ (chỉ thành viên hội thoại) | ❌ (không đọc trộm hội thoại) | `requireAuth` + kiểm thành viên |
| Kênh SSE: `GET /api/stream?token=...` (1) | ❌ `401` | ✅ (chỉ nhận event của `user.id`) | ✅ | `userByToken(req.query.token)` (L782–L784) |
| Đánh giá & báo cáo: `POST /api/reviews`, `POST /api/reports` (2) | ❌ `401` | ✅ (chỉ đánh giá sau hoàn tất, 1 lần/người) | ✅ | `requireAuth` + kiểm trạng thái |
| AI OCR: `POST /api/ai/extract-cover` (1) | ❌ `401` | ✅ (`30`/giờ, ảnh ≤ 5 MB) | ✅ | `requireAuth` + multer filter + rate limit |
| Quản trị: `/api/admin/summary`, `/reports/:id`, `/users`, `/users/:id`, `/listings`, `/listings/:id` (6) | ❌ `401` | ❌ `403` | ✅ (chặn tự khóa / khóa admin khác) | `requireAdmin` (`T06`, `T32`) |

*Tổng kiểm:* `4 + 4 + 1 + 3 + 4 + 3 + 2 + 5 + 7 + 1 + 2 + 1 + 6 = 43` API/SSE route (+ `1` wildcard SPA `GET *`).

## 2. Đối chiếu kiểm soát OWASP Top 10 (rút gọn theo phạm vi MVP)

| Nhóm rủi ro | Biện pháp đã triển khai (`src/server.js` / `app.js`) | Giới hạn / nợ kỹ thuật |
| --- | --- | --- |
| **Broken Access Control (A01)** | `requireAuth`, `requireAdmin`, kiểm sở hữu trên mọi API sửa/xóa/duyệt/chat/hẹn gặp; chặn tự khóa admin. | Chưa có bảng Audit Log riêng cho thao tác quản trị. |
| **Cryptographic Failures (A02)** | Băm mật khẩu `scrypt` + salt ngẫu nhiên 16 byte, so sánh `timingSafeEqual` (L204–L216); token phiên lưu băm SHA-256 (`sessions`, L203). | Chưa mã hóa AES-256 ở mức cột DB cho SĐT. |
| **Injection & XSS (A03)** | Toàn bộ truy vấn SQLite dùng prepared statement placeholder `?`; frontend escape chuỗi qua `esc()` (`app.js` L11). | Chưa cấu hình `Content-Security-Policy (CSP)`. |
| **Auth / Session (A07)** | Rate limit đăng nhập/đăng ký trả `429` (`T13`); hủy token khi logout (`T15`), đổi mật khẩu và khi khóa tài khoản (`T12`). | Token lưu trong `localStorage` (`app.js` L3) và truyền qua query string SSE (`L783`) — nên chuyển sang cookie `HttpOnly; Secure; SameSite=Lax`. |
| **Upload / Security Headers (A05/A08)** | Whitelist MIME ảnh (`jpeg/png/webp/gif`), giới hạn `5 MB`, đặt header `X-Content-Type-Options: nosniff` (`L345`, `T34`). | Chưa chạy công cụ quét tự động (OWASP ZAP / `npm audit` CI). |
| **Lưu ý `report/AI_REPORT.md`** | Bảng `T01–T06` trong `report/AI_REPORT.md` tự ghi rõ là *"kết quả giả lập minh họa tiêu chí đạt chuẩn"*; cần lưu bằng chứng chạy thật nếu dùng làm báo cáo bảo mật chính thức. | Ghi nhận minh bạch để tránh hiểu nhầm. |
