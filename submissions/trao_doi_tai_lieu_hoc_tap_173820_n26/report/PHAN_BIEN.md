# BÁO CÁO PHẢN BIỆN CUỐI KỲ — NHÓM N26

| Thông tin | Chi tiết |
| :--- | :--- |
| Đề tài | CampusShelf — Hệ thống trao đổi tài liệu học tập sinh viên (`trao_doi_tai_lieu_hoc_tap`) |
| Lớp / Nhóm | 173820 — Nhóm N26 |
| Pull Request | [`PR #86`](https://github.com/fossbk-spec/ktpmud-project/pull/86) |
| Thành viên | `173820_n26_tv1`, `173820_n26_tv2`, `173820_n26_tv3` |
| Ngày cập nhật | 24/12/2026 |

---

## 1. Review chéo Nhóm N03 và bài học cho Nhóm N26

### 1.1. Phạm vi review chéo
Tại thời điểm `21:45, 24/12/2026`, Nhóm N03 chỉ có báo cáo tiến độ và slide bản Tuần 6 trên Google Drive, không có mã nguồn hoặc báo cáo cuối kỳ trên GitHub/MS Teams ([`report/ReviewCheo_N03.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/ReviewCheo_N03.md), dòng 10–23). Báo cáo review chéo được thực hiện trên bộ tài liệu Tuần 6 đó và đã thông báo cho giảng viên.

### 1.2. Các nhận xét áp dụng cho bản Tuần 6
* **Thiếu thiết kế CSDL:** Mục 3.2 báo cáo và Slide 22 chỉ có tiêu đề, chưa có ERD, Data Dictionary hay SQL/DDL ([`report/ReviewCheo_N03.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/ReviewCheo_N03.md), dòng 30).
* **Mâu thuẫn mô hình C4 mức C2:** Phần thuyết minh Mục 3.1.2 chỉ mô tả *Sinh viên* và *Hệ thống* (mức C1), trong khi Hình 3.2 và Slide 21 vẽ đủ 4 khối ([`report/ReviewCheo_N03.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/ReviewCheo_N03.md), dòng 36).
* **Sai lệch truy vết RTM và User Story:** `US-02` có kịch bản Gherkin nhưng bị bỏ sót trong RTM; `FR-03` (cập nhật thông tin cá nhân) chưa khớp với `US-01` (đăng nhập) ([`report/ReviewCheo_N03.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/ReviewCheo_N03.md), dòng 37).
* **Sơ đồ C1 và phân tích thực trạng chưa đủ:** Thiếu Gap Matrix so với hệ thống sẵn có của trường và sơ đồ C1 chưa thể hiện đầy đủ tác nhân bên ngoài ([`report/ReviewCheo_N03.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/ReviewCheo_N03.md), dòng 33).
* **Lộ trình và các mục cuối kỳ:** Timeline Slide 5 lệch mốc Sprint 1 (`dòng 31`); các yêu cầu như khung API Gateway đầy đủ, `openapi.yaml`, bộ Test Case và tỷ lệ đóng góp cuối kỳ (`dòng 32`) nằm ngoài phạm vi kỳ vọng thông thường của báo cáo Tuần 6 nên chỉ nên dùng ở mức định hướng ban đầu.

### 1.3. Bài học Nhóm N26 rút ra cho bài nộp của mình  

Sau khi rà soát chéo bản báo cáo Tuần 6 của Nhóm 03, Nhóm 26 đã tự đối chiếu lại toàn bộ báo cáo, quy trình thực hiện và sản phẩm hiện có, từ đó rút ra 5 bài học trọng tâm:

1. **Đặt NFR sát năng lực MVP, kèm cách đo và số liệu nhất quán**
   * *Tồn tại:* Một số chỉ tiêu còn vượt quá phạm vi MVP (chưa có load test 500 CCU, chưa có tập ảnh chuẩn đo AI OCR) và số lượt đo hiệu năng giữa các chương chưa đồng nhất.
   * *Bài học:* Ưu tiên các chỉ số có thể đo kiểm thực tế ngay trên MVP, nêu rõ phương pháp đo và chỉ kết luận đạt khi số liệu khớp nhau xuyên suốt báo cáo.

2. **Viết BDD cụ thể điều kiện biên, bám sát hành vi thực tế của hệ thống**
   * *Tồn tại:* Nhiều kịch bản còn mô tả chung chung (ví dụ `US-01`, tr. 16 chưa ghi rõ ràng buộc mật khẩu ≥ 8 ký tự).
   * *Bài học:* Thể hiện rõ quy tắc kiểm tra và các trường hợp biên trong `Given–When–Then` để dễ dàng chuyển thẳng thành Test Case và tránh lệch giữa đặc tả với mã nguồn.

3. **Bổ sung đặc tả chi tiết Use Case cho các luồng nghiệp vụ cốt lõi**
   * *Tồn tại:* Mục 4.2 (tr. 28–30) mới dừng ở sơ đồ Use Case tổng quan (Hình 4.2) và mô tả ngắn, chưa có bảng đặc tả chi tiết (tiền điều kiện, hậu điều kiện, luồng chính/phụ/ngoại lệ) như điểm mạnh của Nhóm 03.
   * *Bài học:* Cần đặc tả rõ các luồng trọng tâm (Đăng tin AI OCR, Tìm kiếm, Trao đổi & Hẹn gặp, Kiểm duyệt Admin) để đội ngũ phát triển và kiểm thử bám sát thống nhất.

4. **Thống nhất một hệ mã yêu cầu và đồng bộ tài liệu với mã nguồn**
   * *Tồn tại:* Chương 2 (tr. 10–11) đánh mã `FR-AUTH-01`, `FR-POST-01`... nhưng sang Chương 5 (tr. 34–38) lại chuyển sang `FR-01`..`FR-11`.
   * *Bài học:* Sử dụng duy nhất một bộ mã `FR/NFR` xuyên suốt toàn chuỗi (`FR/NFR → US → UC → Bảng DB → API → Test Case`) và cập nhật tài liệu ngay mỗi khi thay đổi kiến trúc hoặc endpoint.

5. **Kiểm duyệt chéo số liệu, nội dung biên tập và ẩn danh trước khi nộp PR**
   * *Tồn tại:* Quá trình tự rà soát phát hiện một số lỗi nhỏ như bảng `TRANSACTIONS` lặp dòng `status` (tr. 49), và Mục 8.2.3 (tr. 62) đề xuất *"giỏ hàng/thanh toán"* trái với `Out-of-Scope` (tr. 8).
   * *Bài học:* Luôn đọc duyệt chéo toàn bộ tài liệu trước khi đóng băng bản nộp, phân tách rõ dữ liệu minh họa với dữ liệu đo thật, ghi nhận công bằng cả ưu điểm khi review chéo, và rà sạch thông tin định danh/mật khẩu mẫu trước khi đẩy lên repository công khai.
---

## 2. Đánh giá rủi ro bảo mật và AI

### 2.1. Phạm vi hiện trạng
Trong `PR #86`, tệp `report/AI_REPORT.md` mới ở mức tổng hợp sơ bộ: bảng `T01–T06` là dữ liệu giả lập minh họa (dòng 11–18, 49) và kiểm thử tự động chạy với `GEMINI_API_KEY` rỗng (`src/test/api.test.js`, dòng 60) nên chưa có số liệu độ chính xác AI OCR thực tế (`report/AI_REPORT.md`, dòng 36). Ở tầng ứng dụng Express (`src/server.js`, dòng 345), mã nguồn hiện thiết lập 1 security header là `X-Content-Type-Options: nosniff` (khác với ghi nhận `5/5 header` tại `report/AI_REPORT.md`, dòng 14).

### 2.2. Ma trận rủi ro và biện pháp kiểm soát

| # | Rủi ro | Mức độ | Biện pháp đã áp dụng & minh chứng | Hạn chế còn lại |
| :-: | :--- | :---: | :--- | :--- |
| 1 | Lộ token phiên (`localStorage`, query string SSE) | Cao | • Server chỉ lưu băm SHA-256 của token trong bảng `sessions` (`src/server.js`, dòng 203, 321, 328).<br>• Đăng xuất hủy token ngay (`src/server.js`, dòng 444–448; `src/test/api.test.js`, dòng 238).<br>• Khóa tài khoản hủy mọi phiên và đóng SSE (`src/server.js`, dòng 861; `src/test/api.test.js`, dòng 207–216).<br>• Client dùng `esc()` để escape HTML (`src/public/app.js`, dòng 11). | Token còn lưu ở `localStorage` (`src/public/app.js`, dòng 3, 59, 63) và truyền qua `/api/stream?token=...` (`src/public/app.js`, dòng 70; `src/server.js`, dòng 782–784); chưa dùng cookie `HttpOnly` và chưa có `CSP`. |
| 2 | Mật khẩu mặc định & xác thực email mặc định tắt | Cao | • Băm mật khẩu bằng `scrypt` với salt 16 byte, so sánh bằng `crypto.timingSafeEqual` (`src/server.js`, dòng 204–216).<br>• Giới hạn tần suất đăng ký, xác thực, đăng nhập sai trả `429` (`src/server.js`, dòng 298–305, 391, 417, 425, 434; `src/test/api.test.js`, dòng 218–226).<br>• `DEMO_MODE` tự tắt khi `NODE_ENV=production` và ẩn admin khỏi endpoint demo (`src/server.js`, dòng 25, 35, 370–374). | `DEMO_PASSWORD` và `ADMIN_PASSWORD` còn giá trị fallback trong code (`src/server.js`, dòng 29, 264–265). `EMAIL_VERIFICATION` mặc định `off` (`dòng 30–32`); nếu bật, mã xác thực đang ghi ra `console.log` (`dòng 385`). |
| 3 | Truy cập trái quyền & lộ SĐT cá nhân (IDOR) | Cao | • Phân quyền qua `requireAuth` / `requireAdmin` (`src/server.js`, dòng 332–340; `src/test/api.test.js`, dòng 92, 121–127, 490).<br>• Kiểm tra quyền sở hữu / người tham gia trên giao dịch, hẹn gặp, chat, đánh giá (`src/server.js`, dòng 665, 671, 696–699, 729–732, 797; `src/test/api.test.js`, dòng 106–119, 139, 169, 378, 422).<br>• Chỉ trả SĐT khi giao dịch đã chấp nhận/hoàn tất và `phone_hidden = 0` (`src/server.js`, dòng 655–659; `src/test/api.test.js`, dòng 408–418).<br>• Dùng truy vấn SQL có tham số (`?`). | Chưa chạy pentest/fuzzing tự động (OWASP ZAP) và chưa có audit log cho thao tác quản trị. |
| 4 | Rủi ro AI (sai lệch kết quả, prompt injection, lạm dụng API) | Trung bình–Cao | • Không gửi mật khẩu/token tới Gemini API (`src/server.js`, dòng 911–920, 943–945).<br>• Giới hạn ảnh 5 MB (`dòng 360`), đề cương 6.000 ký tự (`dòng 938`), timeout 60 giây (`dòng 890`).<br>• Rate limit riêng: 30 lượt/giờ với OCR (`dòng 909`), 40 lượt/giờ với gợi ý (`dòng 941`).<br>• Parse JSON an toàn, giới hạn độ dài, kiểm tra allowlist `category`/`condition` (`dòng 900–904, 922–930`).<br>• Fallback khi thiếu khóa AI (`503` cho OCR, khớp từ khóa cho gợi ý — `src/test/api.test.js`, dòng 510–520).<br>• Người dùng kiểm tra/sửa kết quả trước khi đăng (`src/public/app.js`, dòng 219, 229). | Chưa đo precision/recall của OCR trên tập ảnh có nhãn; chưa kiểm thử prompt injection. `GEMINI_API_KEY` đang đặt trên query string (`src/server.js`, dòng 879), nên chuyển sang header `x-goog-api-key`. |
| 5 | Tải file ảnh & mất dữ liệu trên ổ đĩa tạm | Trung bình | • Giới hạn 5 MB, lọc `mimetype` JPG/PNG/WEBP/GIF, làm sạch tên file (`src/server.js`, dòng 349–360).<br>• Thiết lập `X-Content-Type-Options: nosniff` (`src/server.js`, dòng 345; `src/test/api.test.js`, dòng 529). | Chưa kiểm tra *magic bytes* của ảnh tải lên. SQLite và `/uploads` trên Render Free có thể mất khi restart/redeploy; chưa có backup/restore tự động (`README.md`, dòng 22). |

### 2.3. Kế hoạch khắc phục
1. Chuyển token phiên sang cookie `HttpOnly; Secure; SameSite=Lax` và bổ sung `CSP`, `X-Frame-Options`, `Referrer-Policy`.
2. Loại bỏ fallback mật khẩu mặc định ở môi trường production; chuyển `GEMINI_API_KEY` sang header `x-goog-api-key`.
3. Xác thực tệp ảnh bằng *magic bytes*; chuyển lưu trữ sang PostgreSQL và object storage kèm backup/restore định kỳ.
4. Tạo bộ 20–30 ảnh bìa có nhãn để đo tỷ lệ trích xuất đúng từng trường và bổ sung kiểm thử prompt injection cơ bản.

---

## 3. Truy vết kết quả kiểm thử

### 3.1. Khẳng định được truy vết
Luồng yêu cầu trao đổi và bảo vệ quyền riêng tư SĐT trong [`N26_Danh_Gia_Cuoi_ky.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/N26_Danh_Gia_Cuoi_ky.md) (Câu 2 – Chuỗi 2, dòng 57–67; Câu 5, dòng 128): chỉ chủ bài đăng duyệt được yêu cầu đang ở trạng thái `Chờ phản hồi`; khi hoàn tất giao dịch, bài đăng chuyển sang `Đã trao đổi` và các yêu cầu khác tự động bị đóng; SĐT đối phương chỉ hiển thị sau khi chấp nhận và khi không bật ẩn SĐT; bộ kiểm thử API đạt `35/35 Pass`.

### 3.2. Chuỗi truy vết trong `PR #86`

| Mắt xích | Nội dung | Minh chứng |
| :--- | :--- | :--- |
| Báo cáo kết quả | Khẳng định luồng nghiệp vụ và kết quả `35/35 Pass` ngày 30/11/2026. | [`N26_Danh_Gia_Cuoi_ky.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/N26_Danh_Gia_Cuoi_ky.md) (dòng 57–67, 128, 304–339); [`report/test_report.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/test_report.md) (dòng 10–14, 107–111, 205). |
| Yêu cầu (SRS / RTM) | `FR-04` (quản lý yêu cầu & giao dịch), `FR-AUTH-02` (`US-03`: ẩn SĐT), `FR-TXN-01` (`US-08..10, US-12`). | [`report/SRS.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/SRS.md) (dòng 163–176); [`report/TRACEABILITY.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/TRACEABILITY.md) (dòng 28, 36, 38); commit `b71e94f`. |
| Thiết kế dữ liệu | Thực thể `EXCHANGE_REQUESTS`, `TRANSACTIONS`, `USER` ánh xạ sang bảng SQLite `exchanges`, `listings`, `users.phone`, `users.phone_hidden`. | [`report/ERD.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/ERD.md) (dòng 19–27, 46–61); [`report/DATA_DICTIONARY.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/DATA_DICTIONARY.md) (dòng 7–16, 41–60); [`src/server.js`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/server.js) (dòng 60–118, 187–188, 196–200); commit `389df6d`. |
| Backend | `POST /api/exchanges` chặn tự gửi/trùng/hết khả dụng; `GET /api/exchanges` lọc quyền xem SĐT; `PATCH /api/exchanges/:id` kiểm tra quyền và cập nhật đồng thời trong `db.transaction()`. | [`src/server.js`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/server.js) (dòng 630–642, 643–661, 662–693); commit `39c37c3`. |
| Frontend | Gọi trực tiếp các API liệt kê, gửi yêu cầu và cập nhật trạng thái trao đổi. | [`src/public/app.js`](https://github.com/DangDuyarch/ktpmud-project/tree/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/public) (dòng 295, 528, 565). |
| Mã kiểm thử | `35` hàm `test(...)` trong [`src/test/api.test.js`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/test/api.test.js), gồm `TC-17` (vòng đời & quyền duyệt), `TC-18` (lỗi biên/ngoại lệ), `TC-20` (hoàn tất đóng các yêu cầu khác), `TC-21` (quyền xem/ẩn SĐT). | [`src/test/api.test.js`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/test/api.test.js) (dòng 106–119, 378–394, 395–406, 408–418); commit `01531f7`, `8cfc5b9`. |
| Kết quả chạy & tái lập | `npm test` (`node --test test/api.test.js`, `src/package.json` dòng 10): `35 Pass / 0 Fail / 0 Chưa chạy` (30/11/2026). Có thể tái lập độc lập bằng `cd src && npm install && npm test` (SQLite và thư mục upload tạm). | [`report/test_report.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/test_report.md) (dòng 10–14, 107–111, 205); [`src/test/api.test.js`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/test/api.test.js) (dòng 1–13, 55–60). |

### 3.3. Giới hạn bằng chứng
* Kết quả `35/35 Pass` chỉ bao phủ kiểm thử API hộp đen trên CSDL SQLite cô lập; chưa bao gồm kiểm thử E2E giao diện, load test 500 CCU và đánh giá độ chính xác Gemini API thật ([`report/test_report.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/test_report.md), dòng 36–43, 207).
* Thư mục `report/evidence/` chứa ảnh chụp log chạy `npm test` chưa được đính kèm trong `PR #86` ([`report/test_report.md`](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/report/test_report.md), dòng 70, 177, 214).
