# Khảo sát người dùng & backlog cải tiến — CampusShelf (173820_N26)

Nguồn dữ liệu đối chiếu trực tiếp từ Báo cáo PDF Chương 8 (tr. 59–62), [`../../N26_Danh_Gia_Cuoi_ky.md`](../../N26_Danh_Gia_Cuoi_ky.md) (Câu 6) và các biểu mẫu Google Forms/Sheets do Nhóm 26 thu thập.

## 1. Vòng 1 — Khảo sát nhu cầu trước phát triển (10/2026, `n = 18`)

- **Nguồn:** [Google Forms — Khảo sát nhu cầu](https://forms.gle/aS5UjpfFy19n7ef79) (23 câu hỏi, đa số sinh viên năm 3 ĐHBK Hà Nội).
- **Kết quả chính:**
  - `14 / 18` có nhu cầu sử dụng tài liệu thường xuyên hoặc một vài lần.
  - `15 / 18` từng không tìm được tài liệu ít nhất một lần.
  - `17 / 18` từng có tài liệu cũ còn giá trị nhưng không dùng nữa.
  - `17 / 18` đánh giá ý tưởng tìm sinh viên đang có tài liệu là *"Rất hữu ích"* / *"Khá hữu ích"*.
  - Tính năng được ưu tiên (chọn nhiều đáp án): tìm theo môn học (`16`), tìm theo tên sách (`10`), kết nối người cần với người có (`8`).
- **Giới hạn mẫu:** Cỡ mẫu nhỏ (`n = 18`), thiên về sinh viên năm 3, không đại diện toàn bộ sinh viên.

## 2. Vòng 2 — Khảo sát sau trải nghiệm sản phẩm (29/11–09/12/2026, `n = 35`)

- **Nguồn:** [Google Forms — Phiếu trải nghiệm](https://docs.google.com/forms/d/e/1FAIpQLSfLrAmfcYKNNmQcXANU-2W21jhBe9Swbgc9HMs2S8iMhYb7Lg/viewform) · [Google Sheets — Bảng tổng hợp](https://docs.google.com/spreadsheets/d/1xAAzV5ldFnA0EEqvCRLGUhjgwFGmVk45dJ3MCOiRCP0/edit?resourcekey=&gid=700017518#gid=700017518).
- **Chỉ số tổng quan:**
  - Điểm hài lòng tổng thể trung bình: **`4,37 / 5`** (`5/5`: 14 người — 40,0%; `4/5`: 20 người — 57,1%; `3/5`: 1 người — 2,9%).
  - Tốc độ tìm kiếm & xử lý AI trung bình: **`4,26 / 5`**.
  - Độ ổn định khi thao tác liên tục trung bình: **`4,20 / 5`**.
- **Đánh giá theo chức năng (Đạt / Có lỗi nhỏ / Chưa kiểm thử — `n = 35`):**
  - Đăng ký tài khoản: `34 / 1 / 0` · Đăng nhập/đăng xuất: `33 / 2 / 0` · Tạo bài đăng: `33 / 1 / 1`
  - Gửi yêu cầu trao đổi: `30 / 3 / 2` · Tải ảnh bìa: `28 / 5 / 2` · Xóa bài đăng: `28 / 1 / 6`
  - Cập nhật hồ sơ/ẩn SĐT: `27 / 3 / 5` · Chỉnh sửa bài đăng: `27 / 3 / 5` · Báo cáo vi phạm: `24 / 5 / 6`
  - **Người gửi hủy yêu cầu khi chưa xử lý:** `23 / 6 / 6` *(mục có số lượt phản ánh lỗi nhỏ/chưa mượt cao nhất)*
- **Tóm tắt các góp ý / Bug mở ghi nhận từ khảo sát:**
  - `4` ý kiến phản ánh tốc độ web chậm / lag vài giây hoặc AI xử lý chậm.
  - `2` ý kiến phản ánh giao diện / cỡ chữ trên điện thoại còn nhỏ.
  - `1` ý kiến phản ánh hiện tượng **số `0` ở đầu khi nhập giá** (do `#postPrice` tại `src/public/app.js` L195 khởi tạo sẵn `value="0"`).
- **Cảm nhận về tính năng AI (`n = 35`):**
  - **AI OCR ảnh bìa:** `30` (85,7%) chính xác & hữu ích · `2` (5,7%) cần sửa · `0` sai lệch lớn · `3` (8,6%) chưa kiểm thử.
  - **AI gợi ý tài liệu:** `28` (80,0%) chính xác & hữu ích · `5` (14,3%) cần sửa · `1` (2,9%) sai lệch · `1` (2,9%) chưa kiểm thử.
- **Giới hạn diễn giải:** Đây là phản hồi tự báo cáo ẩn danh, không có dữ liệu ghép cặp trước–sau trên cùng một nhóm; con số người chọn *"có lỗi nhỏ/chưa mượt"* là góp ý UX cần tái hiện, không đồng nghĩa với lỗi kỹ thuật đã xác nhận. Kết quả khảo sát AI **không** thay thế benchmark định lượng trên tập ảnh chuẩn.

## 3. Thay đổi sản phẩm đã thực hiện & backlog cải tiến

### 3.1. Thay đổi sản phẩm đã áp dụng từ phản hồi khảo sát / kiểm thử người dùng
- **Trạng thái chờ (loading state) và cơ chế nhập tay dự phòng cho AI OCR & gợi ý:** Đáp ứng nhóm góp ý về AI xử lý chậm/lỗi khi tải ảnh bìa (`5` ý kiến cần sửa khi tải ảnh bìa, `4` ý kiến phản ánh chậm/lag), nhóm đã bổ sung khóa nút + nhãn trạng thái **`Đang đọc ảnh…`** trong lúc gọi API và thông báo rõ ràng cho phép người dùng kiểm tra hoặc nhập tay khi AI không nhận ra thông tin / thiếu API key ([`src/public/app.js` L223–L234](../../src/public/app.js#L223-L234), [`src/server.js` L906–L955](../../src/server.js#L906-L955) — commit [`39c37c3`](https://github.com/DangDuyarch/ktpmud-project/commit/39c37c34f2538e3d79b729699aa6bde3db278492)).
- **Tối ưu bố cục responsive cơ bản trên màn hình nhỏ (`≤ 620px`):** Chuyển lưới tìm kiếm/biểu mẫu về 1 cột và bật cuộn ngang cho bảng quản trị (`.admin-panel{overflow:auto}`) trong [`src/public/styles.css` L4–L6, L48](../../src/public/styles.css#L4-L6).


### 3.2. Backlog cải tiến ưu tiên tiếp theo

1. **Ưu tiên 1:** Rà soát UX và bổ sung xác nhận rõ trạng thái ở luồng **Hủy yêu cầu khi chưa xử lý** (`23 / 6 / 6`), đồng thời sửa `#postPrice` (`app.js` L195: đổi `value="0"` sang `placeholder="0"` để tránh dư số `0` ở đầu khi nhập giá).
2. **Ưu tiên 2:** Tối ưu trải nghiệm tải/nén ảnh bìa và thông báo trạng thái chờ khi gọi AI OCR; cập nhật thông báo thiếu key ở `app.js` L219 từ `ANTHROPIC_API_KEY` → `GEMINI_API_KEY`.
3. **Ưu tiên 3:** Tăng cỡ chữ/đệm nút responsive trên màn hình điện thoại nhỏ (bảng quản trị, bộ lọc tìm kiếm) và cải thiện trải nghiệm loading khi máy chủ Render Free khởi động lại (cold start).
4. **Lưu ý biên tập:** Mục 8.2.3 Báo cáo PDF (tr. 62) từng nhắc đề xuất *"giỏ hàng/thanh toán"* — nội dung này trái với phạm vi `Out-of-Scope` (tr. 8) nên **không** đưa vào backlog MVP.
