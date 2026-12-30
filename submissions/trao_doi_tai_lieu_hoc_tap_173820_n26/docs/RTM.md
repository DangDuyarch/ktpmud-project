# Ma trận truy vết yêu cầu (RTM) — CampusShelf (173820_N26)

Bản RTM hợp nhất tại `docs/RTM.md` ánh xạ hai chiều giữa mã yêu cầu trong báo cáo (`FR-*` và `NFR-*`), `User Story` (`US-01`–`US-17`), **endpoint thực tế** trong `src/server.js`, **bảng SQLite thực tế** (và tên thực thể khái niệm trong ERD), cùng **test case thực tế** trong `src/test/api.test.js` (`35` hàm `test(...)`).

> **Nguyên tắc trung thực:** Không gộp hoặc suy diễn hai hệ đánh số khác nhau. Cột *Test thực tế* ánh xạ đúng các hàm `test(...)` đang có trong [`../src/test/api.test.js`](../src/test/api.test.js) (ghi `L<dòng>`) và mã `TC-*` tương ứng trong [`../report/test_report.md`](../report/test_report.md).

Chuỗi truy vết chuẩn:

`Requirement ID → User Story → Endpoint (src/server.js) → Bảng SQLite (ERD) → Test (api.test.js / test_report.md)`

---

## 1. Ma trận yêu cầu chức năng (16 mã `FR-*` theo Chương 2 Báo cáo PDF)

| Mã FR | Mã RTM Ch.5 | User Story | Endpoint thực tế (`src/server.js`) | Bảng SQLite (`ERD`) | Test thực tế (`api.test.js` / `test_report.md`) | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- |
| `FR-AUTH-01` | `FR-01` | `US-01`, `US-02` | `POST /api/auth/register` (L388), `/resend` (L415), `/verify` (L423), `/login` (L432), `/logout` (L444), `POST /api/me/password` (L465) | `users`, `sessions` (`USER`) | T02, T03, T13, T14, T15, T17 (`TC-02..06, TC-08`) | **Pass** (email xác thực SMTP đang tắt mặc định `EMAIL_VERIFICATION=off`) |
| `FR-AUTH-02` | `FR-01`, `FR-07` | `US-03` | `GET /api/me` (L451), `PATCH /api/me` (L452) | `users` (`USER`) | T16, T27 (`TC-07, TC-21`) | **Pass** (ẩn SĐT mặc định `phone_hidden=1`) |
| `FR-AUTH-03` | `FR-09` | `US-13` | `POST /api/reviews` (L794), `GET /api/users/:id/reviews` (L475) | `reviews`, `exchanges`, `users` (`REVIEWS`, `TRANSACTIONS`, `USER`) | T09, T18 (`TC-27, TC-28`) | **Pass** |
| `FR-POST-01` | `FR-02` | `US-04` | `POST /api/listings` (L551) | `listings` (`BOOKS` + `BOOK_POSTS`) | T04, T21 (`TC-09, TC-10`) | **Pass** |
| `FR-POST-02` | `FR-02` | `US-05` | `PATCH /api/listings/:id` (L564), `DELETE /api/listings/:id` (L584) | `listings` (`BOOKS` + `BOOK_POSTS`) | T10, T22 (`TC-13, TC-14`) | **Pass** |
| `FR-POST-03` | `FR-10` | `US-17` | `POST /api/reports` (L810) | `reports` *(chưa có trong ERD 8 bảng)* | T11, T31 (`TC-30, TC-31`) | **Pass** (lệch tài liệu ERD — xem [`xuat-sac/erd-verify.md`](xuat-sac/erd-verify.md)) |
| `FR-SRCH-01` | `FR-03` | `US-06`, `US-07` | `GET /api/listings` (L520), `GET /api/listings/:id` (L544) | `listings` (`BOOKS` + `BOOK_POSTS`) | T04, T22 (`TC-09, TC-13`) | **Pass** |
| `FR-SRCH-02` | `FR-03` | `US-06` | `GET /api/listings` (L520) | `listings` (`BOOKS` + `BOOK_POSTS`) | T19 (`TC-11`) | **Pass** |
| `FR-SRCH-03` | `FR-03` | `US-06` | `GET /api/listings` (L520, `sort=price_asc`, `sort=near`) | `listings` (`BOOKS` + `BOOK_POSTS`) | T19, T20 (`TC-11, TC-12`) | **Pass** (định vị Landmark tĩnh) |
| `FR-TXN-01` | `FR-06` | `US-08`, `US-09`, `US-10`, `US-12` | `POST /api/exchanges` (L630), `GET /api/exchanges` (L643), `PATCH /api/exchanges/:id` (L662) | `exchanges`, `listings` (`EXCHANGE_REQUESTS`, `TRANSACTIONS`) | T05, T07, T25, T26 (`TC-17..20`) | **Pass** (`db.transaction()` bảo đảm toàn vẹn) |
| `FR-TXN-02` | `FR-07`, `FR-08` | `US-11` | `POST/GET /api/conversations` (L733, L746), `GET/POST /api/messages/:key` (L757, L762), `GET /api/unread` (L772), `GET /api/notifications` (L780), `POST /api/notifications/read-all` (L781), `GET /api/stream` (L782), `POST /api/exchanges/:id/meetings` (L700), `PATCH /api/meetings/:id` (L714) | `conversations`, `messages`, `notifications`, `meetings` (`MESSAGES`, `MEETINGS`) | T08, T28, T29, T30, T35 (`TC-22..26`) | **Pass API** (T35 mới kiểm xác thực & mở kênh SSE, chưa test E2E đẩy sự kiện tới 2 trình duyệt) |
| `FR-TXN-03` | `FR-06`, `FR-09` | `US-13`, `US-14` | `PATCH /api/exchanges/:id` (L662), `GET /api/exchanges` (L643), `POST /api/reviews` (L794) | `exchanges`, `reviews`, `listings` | T05, T09, T26 (`TC-17, TC-20, TC-27`) | **Pass một phần** (chưa có test tách riêng cho màn hình lịch sử `US-14`) |
| `FR-AI-01` | `FR-05` | `US-04` | `POST /api/ai/extract-cover` (L906) | `listings` (metadata sau khi user xác nhận) | T33 (`TC-16`) | **Chưa kiểm thử AI thật** (test offline với `GEMINI_API_KEY` trống → xác nhận trả `503`) |
| `FR-AI-02` | `FR-05` | *(chưa có US riêng trong 17 US)* | `POST /api/ai/recommend` (L937) | `listings` | T33 (`TC-16`) | **Pass nhánh fallback từ khóa** (`ai: false`); chưa benchmark Gemini thật |
| `FR-ADM-01` | `FR-10` | `US-16` | `GET /api/admin/listings` (L864), `PATCH /api/admin/listings/:id` (L867), `PATCH /api/admin/reports/:id` (L832) | `listings`, `reports` | T11, T23, T31 (`TC-30..32`) | **Pass** |
| `FR-ADM-02` | `FR-11` | `US-15`, `US-17` | `GET /api/admin/summary` (L822), `GET /api/admin/users` (L849), `PATCH /api/admin/users/:id` (L853), `PATCH /api/admin/reports/:id` (L832) | `users`, `sessions`, `reports` | T06, T11, T12, T31, T32 (`TC-29..34`) | **Pass** |
| *(bổ sung)* | `FR-04` | *(chưa có US trong 17 US)* | `GET/POST /api/requests` (L596, L601), `PATCH /api/requests/:id` (L613) | `requests`, `notifications` *(chưa có trong ERD 8 bảng)* | T24 (`TC-15`) | **Pass** (cần bổ sung vào danh mục US & ERD) |

---

## 2. Ma trận yêu cầu phi chức năng (NFR)

| Mã NFR (Test Report) | Tiêu chí | Ngưỡng trong Báo cáo Ch.2 | Bằng chứng hiện có | Trạng thái |
| --- | --- | --- | --- | --- |
| `NFR-01` | Xác thực API | Bearer Token; từ chối `401` khi thiếu/sai token | T03, T15, T35 (`src/server.js` L332–L340) | **Pass (tầng API)** |
| `NFR-02` | Phân quyền RBAC & sở hữu tài nguyên | Tách `student` / `admin`; chặn IDOR | T06, T10, T22, T23, T25, T28, T31, T32 | **Pass (tầng API)** |
| `NFR-03` | Validation đầu vào & xử lý lỗi | Chặn trường rỗng/sai kiểu/trạng thái sai | T02, T04, T09, T14, T16, T17, T21, T24, T25, T28, T31 | **Pass (tầng API)** |
| `NFR-04` | Chống brute-force đăng nhập | Rate limit trả HTTP `429` | T13 (`src/server.js` L298–L305, L434) | **Pass** |
| `NFR-05` | Vô hiệu token sau logout / khóa TK | Xóa bản ghi `sessions` ngay lập tức | T12, T15 (`src/server.js` L446, L861) | **Pass** |
| `NFR-06` | Bảo vệ thông tin cá nhân (SĐT) | `phone_hidden DEFAULT 1`, chỉ lộ sau chấp nhận | T16, T27 (`src/server.js` L188, L655–L659) | **Pass** (chưa mã hóa AES-256 ở mức cột) |
| `NFR-07` | Security header cơ bản | `X-Content-Type-Options: nosniff` | T34 (`src/server.js` L345) | **Pass cơ bản** (chưa cấu hình `CSP`) |
| `NFR-08` | Hiệu năng & tải đồng thời | `≤ 3s` tìm kiếm; API p95 `≤ 500ms`; `≥ 500` CCU | Có đo P95 5 endpoint trên Render (`418–842 ms`, xem [`../report/AI_REPORT.md`](../report/AI_REPORT.md) — **lệch số lượt đo `20` vs `500`**); **chưa** load test 500 CCU | **Đạt một phần** |
| `NFR-09` | Bảo mật chuyên sâu (OWASP) | Kiểm thử lỗ hổng, cookie `HttpOnly` | Rà soát tĩnh mã nguồn tại [`xuat-sac/security-rbac.md`](xuat-sac/security-rbac.md); chưa chạy OWASP ZAP/pentest; token đang lưu `localStorage` | **Chưa kiểm chứng đầy đủ** |
| `NFR-10` | Độ bền dữ liệu & backup/restore | Availability `≥ 99,5%`, RPO `≤ 24h`, RTO `≤ 2h` | Render Free dùng ổ đĩa tạm (rủi ro mất SQLite & `/uploads` khi restart); chưa triển khai backup tự động | **Chưa đạt** (đã công khai giới hạn) |

---

## 3. Các khoảng trống truy vết đã phát hiện (minh bạch)

1. **Hệ mã FR chưa đồng nhất:** Báo cáo PDF Ch.2 dùng `FR-AUTH-01`.. (16 mã), Ch.5 dùng `FR-01`..`FR-11`, `report/SRS.md` dùng `FR-01`..`FR-08`.
2. **Chênh lệch bảng dữ liệu:** ERD có 8 thực thể khái niệm, trong khi `src/server.js` có **11 bảng SQLite** (`requests`, `reports`, `sessions`, `notifications`, `conversations` chưa nằm trong ERD; ngược lại `BOOKS` và `BOOK_POSTS` được gộp thành `listings`). Chi tiết tại [`xuat-sac/erd-verify.md`](xuat-sac/erd-verify.md).
3. **2 chức năng chưa có User Story riêng trong 17 US:** `FR-AI-02` (gợi ý sách theo đề cương) và `FR-04` (đăng nhu cầu tìm tài liệu `requests`).
4. **Liên kết chi tiết:** Xem phân tích sâu 4 luồng trọng tâm tại [`xuat-sac/traceability.md`](xuat-sac/traceability.md).
