# Truy vết sâu các luồng trọng tâm — CampusShelf (173820_N26)

Bổ sung cho ma trận tổng thể tại [`../RTM.md`](../RTM.md), tài liệu này truy vết chi tiết **4 chuỗi nghiệp vụ trọng tâm** từ vấn đề người dùng → yêu cầu → thiết kế → mã nguồn → kiểm thử → giới hạn thực tế.

---

## Luồng 1 — Đăng tin tài liệu với AI OCR & cơ chế dự phòng (`FR-POST-01`, `FR-AI-01` / `US-04`)

| Mắt xích | Minh chứng |
| --- | --- |
| Vấn đề người dùng | Người nhượng ngại mất thời gian gõ tay tên sách, tác giả, môn học (khảo sát `n = 18`, tr. 59–60 Báo cáo PDF). |
| Yêu cầu / BDD | `FR-POST-01`, `FR-AI-01`; `US-04` (tải ảnh bìa, rà soát/sửa thông tin trước khi đăng). |
| Thiết kế | DFD mức 1 Tiến trình `2.0` ↔ module `AI` ([`../diagrams/04_dfd_muc_1.xml`](../diagrams/04_dfd_muc_1.xml)); [`ADR-004`](../adr/README.md#adr-004). |
| Backend | `POST /api/ai/extract-cover` (`src/server.js` L906–L936): giới hạn ảnh ≤ 5 MB (L358), MIME whitelist (JPG/PNG/WEBP/GIF), rate limit `30`/giờ (L909), timeout 60s (L890), parse JSON an toàn & trả `503` khi thiếu `GEMINI_API_KEY`. `POST /api/listings` (L551). |
| Frontend | `src/public/app.js` (L219, L229–L231): hiển thị dữ liệu gợi ý để sinh viên chỉnh sửa trước khi gửi đăng. |
| Test case | `T04` (L96), `T21` (L312), `T33` (L510 — kiểm tra nhánh thiếu khóa AI trả `503` và yêu cầu token). |
| Giới hạn | Chưa đo precision/recall của Gemini API thật trên tập ảnh bìa có gán nhãn. |

---

## Luồng 2 — Tìm kiếm, lọc đa tiêu chí & gợi ý theo đề cương (`FR-SRCH-01..03`, `FR-AI-02` / `US-06`, `US-07`)

| Mắt xích | Minh chứng |
| --- | --- |
| Vấn đề người dùng | `15/18` người từng không tìm được tài liệu; ưu tiên tìm theo môn học (`16/18`) và tên sách (`10/18`). |
| Yêu cầu / BDD | `FR-SRCH-01..03`, `FR-AI-02`; `US-06`, `US-07` (`FR-AI-02` chưa có US riêng — đã ghi tại `RTM.md`). |
| Thiết kế | DFD mức 1 Tiến trình `3.0` ↔ `D2` và `AI`; `listings` với index `idx_listings_status` (`src/server.js` L197). |
| Backend | `GET /api/listings` (L520–L543) hỗ trợ `q`, `mode`, `course`, `condition`, `category`, `location`, `max_price`, `sort=price_asc|near`, `mine=1`, `lat`, `lng`. `POST /api/ai/recommend` (L937–L955) giới hạn 6.000 ký tự, `40`/giờ, fallback khớp từ khóa tiếng Việt. |
| Test case | `T04` (L96), `T19` (L280), `T20` (L299 — sắp xếp theo khoảng cách GPS Landmark), `T22` (L322), `T33` (L510). |
| Giới hạn | Chưa hỗ trợ pagination ở `GET /api/listings`; vị trí điểm hẹn dựa trên danh sách Landmark cố định (chưa tích hợp bản đồ GPS động). |

---

## Luồng 3 — Trao đổi, bảo vệ SĐT, hẹn gặp, chat SSE & đánh giá (`FR-TXN-01..03`, `FR-AUTH-02..03` / `US-03`, `US-08..13`)

| Mắt xích | Minh chứng |
| --- | --- |
| Vấn đề người dùng | Ngại lừa đảo, lo lộ SĐT cá nhân và khó thống nhất điểm gặp an toàn. |
| Yêu cầu / BDD | `FR-TXN-01..03`, `FR-AUTH-02..03`; `US-03`, `US-08`–`US-13`. |
| Thiết kế | DFD mức 1 Tiến trình `4.0` ↔ `D2`, `D3`, `D4`; [`ADR-003`](../adr/README.md#adr-003); bảng `exchanges`, `meetings`, `conversations`, `messages`, `reviews`, `notifications`. |
| Backend | `POST/GET/PATCH /api/exchanges` (L630–L693, dùng `db.transaction()` tại L674–L684 khi hoàn tất); ẩn SĐT mặc định `phone_hidden DEFAULT 1` (L188), chỉ chia sẻ khi `Đã chấp nhận`/`Đã hoàn tất` và `phone_hidden = 0` (L655–L659); hẹn gặp (L700–L714); chat & SSE (L733–L791); đánh giá 1–5 sao (L794). |
| Test case | `T05` (L106), `T07` (L129), `T08` (L139), `T09` (L153), `T25` (L378), `T26` (L395), `T27` (L408), `T28` (L422), `T29` (L448), `T30` (L464), `T35` (L532). |
| Giới hạn | `T35` mới kiểm xác thực & header `text/event-stream`, chưa kiểm chứng E2E đẩy sự kiện tức thời giữa 2 phiên trình duyệt. Token SSE đang truyền qua query string. |

---

## Luồng 4 — Báo cáo vi phạm & quản trị RBAC (`FR-POST-03`, `FR-ADM-01..02` / `US-15..17`)

| Mắt xích | Minh chứng |
| --- | --- |
| Vấn đề người dùng | Ngăn chặn tin rác/vi phạm bản quyền và tài khoản lừa đảo. |
| Yêu cầu / BDD | `FR-POST-03`, `FR-ADM-01..02`; `US-15`–`US-17`. |
| Thiết kế | DFD mức 1 Tiến trình `5.0` ↔ `D1`, `D2`, `D3`, `D5`; middleware `requireAdmin` (`src/server.js` L332–L340). |
| Backend | `POST /api/reports` (L810), `GET /api/admin/summary` (L822), `PATCH /api/admin/reports/:id` (L832), `GET/PATCH /api/admin/users` (L849, L853 — xóa toàn bộ `sessions` khi khóa tại L861), `GET/PATCH /api/admin/listings` (L864, L867). |
| Test case | `T06` (L121), `T11` (L189), `T12` (L207), `T23` (L339), `T31` (L476), `T32` (L490). |
| Giới hạn | Chưa có bảng Audit Log riêng lưu lịch sử thao tác quản trị. |
