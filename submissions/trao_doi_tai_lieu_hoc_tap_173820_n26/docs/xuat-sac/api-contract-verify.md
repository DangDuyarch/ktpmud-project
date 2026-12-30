# Kiểm tra hợp đồng API thực tế — CampusShelf (173820_N26)

Liệt kê toàn bộ **43 API/SSE endpoint** (cùng 1 wildcard phục vụ SPA `GET *`) được trích trực tiếp từ [`../../src/server.js`](../../src/server.js) (tổng `985` dòng). Đặc tả chuẩn máy đọc **OpenAPI 3.0.3** đã được bổ sung tại [`openapi.yaml`](openapi.yaml) với định dạng lỗi thống nhất `{ "error": "<string>" }`, đối chiếu với bảng đặc tả tóm tắt ở Mục 6.3 Báo cáo PDF (tr. 51–53).

## 1. Danh mục 44 route trong `src/server.js`

| # | Method | Đường dẫn | Dòng | Middleware / xác thực | Nhóm |
| :-: | --- | --- | :-: | --- | --- |
| 1 | `GET` | `/api/health` | L365 | Công khai | Hệ thống |
| 2 | `GET` | `/api/meta` | L366 | Công khai | Hệ thống |
| 3 | `GET` | `/api/auth/demo-accounts` | L370 | Công khai (khi bật demo) | Xác thực |
| 4 | `POST` | `/api/auth/register` | L388 | Công khai (rate limit) | Xác thực |
| 5 | `POST` | `/api/auth/resend` | L415 | Công khai (rate limit) | Xác thực |
| 6 | `POST` | `/api/auth/verify` | L423 | Công khai (rate limit) | Xác thực |
| 7 | `POST` | `/api/auth/login` | L432 | Công khai (rate limit) | Xác thực |
| 8 | `POST` | `/api/auth/logout` | L444 | Đọc Bearer token trực tiếp (nếu có thì xóa session) | Xác thực |
| 9 | `GET` | `/api/me` | L451 | `requireAuth` | Hồ sơ |
| 10 | `PATCH` | `/api/me` | L452 | `requireAuth` | Hồ sơ |
| 11 | `POST` | `/api/me/password` | L465 | `requireAuth` | Hồ sơ |
| 12 | `GET` | `/api/users/:id/reviews` | L475 | Công khai | Đánh giá |
| 13 | `GET` | `/api/listings` | L520 | Tùy chọn token (`mine=1` bắt buộc) | Tài liệu |
| 14 | `GET` | `/api/listings/:id` | L544 | Tùy chọn token (bài ẩn chỉ chủ/admin) | Tài liệu |
| 15 | `POST` | `/api/listings` | L551 | `requireAuth` | Tài liệu |
| 16 | `PATCH` | `/api/listings/:id` | L564 | `requireAuth` + chủ bài | Tài liệu |
| 17 | `DELETE` | `/api/listings/:id` | L584 | `requireAuth` + chủ bài | Tài liệu |
| 18 | `GET` | `/api/requests` | L596 | Tùy chọn token | Nhu cầu tìm |
| 19 | `POST` | `/api/requests` | L601 | `requireAuth` | Nhu cầu tìm |
| 20 | `PATCH` | `/api/requests/:id` | L613 | `requireAuth` + chủ nhu cầu | Nhu cầu tìm |
| 21 | `POST` | `/api/exchanges` | L630 | `requireAuth` | Trao đổi |
| 22 | `GET` | `/api/exchanges` | L643 | `requireAuth` + lọc quyền xem SĐT | Trao đổi |
| 23 | `PATCH` | `/api/exchanges/:id` | L662 | `requireAuth` + kiểm vai trò/trạng thái | Trao đổi |
| 24 | `POST` | `/api/exchanges/:id/meetings` | L700 | `requireAuth` + người tham gia | Hẹn gặp |
| 25 | `PATCH` | `/api/meetings/:id` | L714 | `requireAuth` + người tham gia | Hẹn gặp |
| 26 | `POST` | `/api/conversations` | L733 | `requireAuth` | Chat |
| 27 | `GET` | `/api/conversations` | L746 | `requireAuth` | Chat |
| 28 | `GET` | `/api/messages/:key` | L757 | `requireAuth` + thành viên hội thoại | Chat |
| 29 | `POST` | `/api/messages/:key` | L762 | `requireAuth` + thành viên hội thoại | Chat |
| 30 | `GET` | `/api/unread` | L772 | `requireAuth` | Chat |
| 31 | `GET` | `/api/notifications` | L780 | `requireAuth` | Thông báo |
| 32 | `POST` | `/api/notifications/read-all` | L781 | `requireAuth` | Thông báo |
| 33 | `GET` | `/api/stream` | L782 | Query token (`req.query.token`) | SSE realtime |
| 34 | `POST` | `/api/reviews` | L794 | `requireAuth` + giao dịch hoàn tất | Đánh giá |
| 35 | `POST` | `/api/reports` | L810 | `requireAuth` | Báo cáo |
| 36 | `GET` | `/api/admin/summary` | L822 | `requireAdmin` | Quản trị |
| 37 | `PATCH` | `/api/admin/reports/:id` | L832 | `requireAdmin` | Quản trị |
| 38 | `GET` | `/api/admin/users` | L849 | `requireAdmin` | Quản trị |
| 39 | `PATCH` | `/api/admin/users/:id` | L853 | `requireAdmin` | Quản trị |
| 40 | `GET` | `/api/admin/listings` | L864 | `requireAdmin` | Quản trị |
| 41 | `PATCH` | `/api/admin/listings/:id` | L867 | `requireAdmin` | Quản trị |
| 42 | `POST` | `/api/ai/extract-cover` | L906 | `requireAuth` + multer (5 MB) + rate limit | Trợ lý AI |
| 43 | `POST` | `/api/ai/recommend` | L937 | Tùy chọn token + rate limit + fallback | Trợ lý AI |
| 44 | `GET` | `*` | L970 | Công khai (trả `404` JSON cho `/api/*`, còn lại trả `index.html`) | SPA fallback |

## 2. Khác biệt giữa Báo cáo PDF Mục 6.3 và mã nguồn thực tế

| Trong Báo cáo PDF Mục 6.3 (khái niệm) | Thực tế trong `src/server.js` |
| --- | --- |
| `/api/documents` (`GET`, `POST`, `PUT`, `DELETE`) | `/api/listings` (`GET`, `POST`, `PATCH`, `DELETE`) |
| `/api/requests` cho trao đổi | `/api/exchanges` cho trao đổi; `/api/requests` dùng cho **nhu cầu tìm tài liệu** |
| `/api/ai/ocr` | `/api/ai/extract-cover` |
| `/api/messages/:transactionId` | `/api/conversations` + `/api/messages/:key` + `/api/stream` (SSE) |

*Khuyến nghị:* Ở phiên bản tiếp theo, cập nhật lại Mục 6.3 trong báo cáo Word/PDF và xuất `openapi.yaml` khớp đúng 43 route trên.
