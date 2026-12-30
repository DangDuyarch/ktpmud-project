# Đối chiếu ERD và schema SQLite thực tế — CampusShelf (173820_N26)

Tài liệu này đối chiếu **minh bạch** giữa:
- **Mô hình khái niệm (ERD 8 bảng)** trong Báo cáo PDF Hình 6.2.2 (tr. 45), [`../../report/ERD.md`](../../report/ERD.md), [`../../report/DATA_DICTIONARY.md`](../../report/DATA_DICTIONARY.md) và [`../diagrams/07_erd.xml`](../diagrams/07_erd.xml).
- **Schema vật lý đang chạy** gồm **11 bảng SQLite + 4 index** trong [`../../src/server.js`](../../src/server.js) (L60–L200).

## 1. Bảng ánh xạ trực tiếp

| Bảng SQLite (`src/server.js`) | Dòng định nghĩa | Thực thể ERD tương ứng | Ghi chú đối chiếu |
| --- | :-: | --- | --- |
| `users` | L60 | `USER` | Khớp nghiệp vụ; bản thực tế bổ sung `phone`, `phone_hidden DEFAULT 1`, `role`, `email_verified` qua migration L183–L196. |
| `listings` | L70 | `BOOKS` + `BOOK_POSTS` | Bản MVP gộp thông tin đầu sách và bài đăng vào 1 bảng để giảm join và đơn giản hóa CRUD trong 15 tuần. |
| `exchanges` | L107 | `EXCHANGE_REQUESTS` + `TRANSACTIONS` | Bản MVP gộp yêu cầu trao đổi và giao dịch thành 1 bảng quản lý trạng thái (`Chờ phản hồi`, `Đã chấp nhận`, `Đã từ chối`, `Đã hủy`, `Đã hoàn tất`). |
| `meetings` | L168 | `MEETINGS` | Khớp trực tiếp (thời gian, địa điểm Landmark, trạng thái hẹn gặp). |
| `messages` | L99 | `MESSAGES` | Khớp trực tiếp; gắn theo `conversation_key`. |
| `reviews` | L119 | `REVIEWS` | Khớp trực tiếp (1–5 sao, nhận xét, chặn đánh giá trùng). |
| `requests` | L88 | *(chưa có trong ERD)* | Lưu nhu cầu tìm tài liệu (`FR-04`, kiểm thử tại `T24` / `TC-15`). |
| `reports` | L131 | *(chưa có trong ERD)* | Lưu báo cáo vi phạm (`FR-POST-03`, `FR-ADM-02`, kiểm thử tại `T11`, `T31`). |
| `sessions` | L141 | *(chưa có trong ERD)* | Lưu `token_hash` (SHA-256) phục vụ đăng xuất và thu hồi phiên ngay khi khóa tài khoản (`T12`, `T15`). |
| `notifications` | L148 | *(chưa có trong ERD)* | Lưu thông báo chưa đọc/đã đọc cho người dùng (`T24`, `T30`). |
| `conversations` | L158 | *(chưa có trong ERD)* | Quản lý hội thoại 1–1 và số tin chưa đọc (`T29`). |

## 2. Chỉ mục (Index) đang tạo trong `src/server.js` (L197–L200)

| Tên index | Bảng & cột | Mục đích |
| --- | --- | --- |
| `idx_listings_status` | `listings(status)` | Tăng tốc lọc bài đang hiển thị / đã gỡ / đã trao đổi |
| `idx_exchanges_users` | `exchanges(requester_id, owner_id)` | Tăng tốc truy vấn danh sách trao đổi của mỗi sinh viên |
| `idx_messages_conv` | `messages(conversation_key)` | Tăng tốc đọc lịch sử hội thoại |
| `idx_notifications_user` | `notifications(user_id, is_read)` | Tăng tốc đếm thông báo chưa đọc |

## 3. Điểm lệch tài liệu cần đồng bộ ở bản tiếp theo

1. **Tên bảng trong tài liệu:** `DATA_DICTIONARY.md` dùng `BOOK_POSTS` và `USER`, còn một số đoạn kiến trúc ghi `BOOKS_POSTS` / `USERS`.
2. **Dòng lặp trong báo cáo PDF cũ:** Bảng `TRANSACTIONS` (Báo cáo PDF tr. 49) từng lặp dòng `status` — đã loại bỏ trong [`../../report/DATA_DICTIONARY.md`](../../report/DATA_DICTIONARY.md).
3. **ERD chuẩn 3NF vs MVP SQLite:** Tách `BOOKS` & `BOOK_POSTS` và `EXCHANGE_REQUESTS` & `TRANSACTIONS` ở ERD là thiết kế mục tiêu chuẩn 3NF (phù hợp khi chuyển sang PostgreSQL); bản MVP SQLite gộp bảng để tối ưu tốc độ phát triển và hiện bổ sung 5 bảng vận hành (`requests`, `reports`, `sessions`, `notifications`, `conversations`).
4. **Hạn chế:** Chưa có ràng buộc mã hóa cột `AES-256` cho SĐT; chưa có tệp SQL DDL tách rời (`schema.sql`) và chưa có bảng `audit_logs` riêng cho thao tác Admin.
