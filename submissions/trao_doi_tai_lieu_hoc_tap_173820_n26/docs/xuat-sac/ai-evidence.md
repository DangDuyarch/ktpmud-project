# Đối chiếu sử dụng AI & kiểm soát chất lượng — CampusShelf (173820_N26)

Bổ sung đối chiếu trực tiếp cho [`../../AI_USAGE.md`](../../AI_USAGE.md) và [`../../report/AI_REPORT.md`](../../report/AI_REPORT.md), phân tách rõ hai vai trò của AI trong đề tài:

1. **AI/GenAI trong quá trình phát triển (SDLC):** ChatGPT (GPT-4o), Google Gemini, Claude, GitHub Copilot — hỗ trợ soạn thảo tài liệu, rà soát câu hỏi khảo sát, gợi ý mã khung, dữ liệu mẫu và kiểm thử API.
2. **AI tích hợp trong sản phẩm (Runtime):** Gọi Google Gemini API (`GEMINI_API_KEY`, tùy chọn) cho 2 tính năng: nhận diện ảnh bìa (`POST /api/ai/extract-cover`) và gợi ý sách theo đề cương (`POST /api/ai/recommend`).

## 1. Ví dụ cụ thể về phát hiện lỗi AI & can thiệp của thành viên

| Hạng mục | Lỗi / lệch AI sinh ra | Can thiệp sửa đổi của nhóm | Minh chứng |
| --- | --- | --- | --- |
| **Kịch bản BDD & phạm vi** | AI tự sinh luồng giỏ hàng, thanh toán thẻ kiểu TMĐT chung chung. | Lược bỏ toàn bộ luồng ngoài phạm vi; giữ luồng hẹn gặp trực tiếp tại Landmark. | [`../../AI_USAGE.md`](../../AI_USAGE.md) (L30, L32) |
| **ERD & Data Dictionary** | Sinh thêm bảng PostgreSQL mục tiêu và lặp dòng `status` trong `TRANSACTIONS`. | Rà soát lại khớp schema SQLite thực tế và xóa dòng lặp trong `DATA_DICTIONARY.md`. | [`../../AI_USAGE.md`](../../AI_USAGE.md) (L47, L49), [`../../report/DATA_DICTIONARY.md`](../../report/DATA_DICTIONARY.md) |
| **Backend & triển khai Render** | Chưa xử lý rủi ro mất dữ liệu ổ đĩa tạm & spin-down trên Render Free. | Ghi nhận rõ giới hạn trong `README.md`, thêm fallback thủ công khi thiếu `GEMINI_API_KEY`, không gửi mật khẩu/token sang AI. | [`../../AI_USAGE.md`](../../AI_USAGE.md) (L65, L68), [`../../src/server.js`](../../src/server.js) (L906–L955) |
| **Frontend CSS & validation** | CSS ban đầu bị tràn khung trên điện thoại nhỏ; thiếu kiểm tra đầu vào rỗng phía client. | Chỉnh sửa lại Grid/Flexbox và bổ sung validation trước khi gọi `fetch()`. | [`../../AI_USAGE.md`](../../AI_USAGE.md) (L84, L86) |
| **Bộ test API** | Script `npm test` lỗi module trên Node 24 (`S-01`) và lỗi `EPERM` dọn file tạm trên Windows (`S-02`). | Trỏ thẳng `node --test test/api.test.js` và chờ server thoát hẳn mới xóa thư mục tạm. | [`../../report/test_report.md`](../../report/test_report.md) (L187–L190) |

## 2. Minh bạch giới hạn đánh giá AI runtime

- Bộ kiểm thử tự động `src/test/api.test.js` chạy offline với `GEMINI_API_KEY` để trống (`L60`), nên **`T33` (`TC-16`) chỉ chứng minh nhánh dự phòng** (`503` cho OCR và khớp từ khóa cho gợi ý), **không** chứng minh độ chính xác của mô hình Gemini trên ảnh bìa thật.
- Số liệu khảo sát `85,7%` (AI OCR) và `80,0%` (AI gợi ý) là cảm nhận hữu ích của `n = 35` người dùng ([`user-feedback.md`](user-feedback.md)), **không** thay thế thước đo precision/recall trên tập ảnh chuẩn có gán nhãn.
- Lớp bảo vệ đầu vào/đầu ra đã kiểm chứng trong `src/server.js`: ảnh ≤ `5 MB`, đề cương ≤ `6.000` ký tự, timeout `60s`, rate limit `30`/giờ (OCR) & `40`/giờ (gợi ý), kiểm soát danh sách `CATEGORIES`/`CONDITIONS`, người dùng luôn chỉnh sửa được trước khi lưu.
## 3. Kiểm thử thực tế chất lượng đầu ra AI Runtime (10 ảnh bìa thật)

- **Endpoint kiểm thử:** `POST /api/ai/extract-cover`
- **Mô hình AI:** Google Gemini API (`gemini-3.5-flash-lite` qua biến môi trường `GEMINI_API_KEY`)
- **Quy mô mẫu:** 10 ảnh bìa sách/tài liệu thực tế (tiếng Việt, tiếng Anh, tiếng Nhật; gồm cả ảnh xoay ngang/dọc). *Không commit ảnh chứa thông tin cá nhân hay API key.*

| STT | Ảnh bìa  | Thông tin thật trên bìa (Tên / Tác giả / Môn / Loại) | Kết quả Gemini trả về (trên form) | Đánh giá đúng/sai |
| :---: | --- | --- | --- | --- |
| **1** | [ảnh](https://drive.google.com/file/d/1w8eQ6Zohk4oglB_4De9Mtwy0mohlMuW7/view?usp=sharing) | Giáo trình Lịch sử Đảng Cộng sản Việt Nam / Bộ Giáo dục và Đào tạo / Lịch sử Đảng Cộng sản Việt Nam / Giáo trình | **Tên:** Giáo trình Lịch sử Đảng Cộng sản Việt Nam<br>**Tác giả:** Bộ Giáo dục và Đào tạo<br>**Môn:** Lịch sử Đảng Cộng sản Việt Nam<br>**Loại:** Giáo trình — **Tình trạng:** Tốt | **Đúng 100%** |
| **2** | [ảnh](https://drive.google.com/file/d/1xCWRaFv92K0tL9975p4opWKUGqVBkA0X/view?usp=sharing) | 漢字たまご 初級 (KANJI TAMAGO) / 嶋田和子 (監修) / Tiếng Nhật / Giáo trình *(ảnh xoay ngang)* | **Tên:** 漢字たまご 初級 BEGINNER KANJI TAMAGO<br>**Tác giả:** 嶋田和子 監修<br>**Môn:** Tiếng Nhật<br>**Loại:** Giáo trình — **Tình trạng:** Tốt | **Đúng 100%** (tự xoay chiều & nhận diện chính xác tiếng Nhật/Kanji) |
| **3** | [ảnh](https://drive.google.com/file/d/1gcMfvQeHgAey7GsrT_O4qeFh_NZPY3Wi/view?usp=sharing) | Bài giảng Lý thuyết mạch / Nguyễn Hữu Phát (Chủ biên), Đào Lê Thu Thảo / Lý thuyết mạch / Bài giảng in | **Tên:** BÀI GIẢNG LÝ THUYẾT MẠCH<br>**Tác giả:** NGUYỄN HỮU PHÁT (Chủ biên), ĐÀO LÊ THU THẢO<br>**Môn:** Lý thuyết mạch<br>**Loại:** Bài giảng in — **Tình trạng:** Tốt | **Đúng 100%** (phân loại đúng *Bài giảng in* thay vì *Giáo trình*) |
| **4** | [ảnh](https://drive.google.com/file/d/1YFFtpB_8s-GCBRXBxrq_1BT-ZnXAdwMy/view?usp=sharing) | できる日本語 わたしの文法ノート 初級 / 嶋田和子 監修, できる日本語教材開発プロジェクト 著 / Tiếng Nhật / Giáo trình *(ảnh xoay ngang)* | **Tên:** できる日本語 わたしの文法ノート 初級<br>**Tác giả:** 嶋田和子 監修 / できる日本語教材開発プロジェクト 著<br>**Môn:** Tiếng Nhật<br>**Loại:** Giáo trình — **Tình trạng:** Tốt | **Đúng 100%** |
| **5** | [ảnh](https://drive.google.com/file/d/1tDjYYkQFmYWYdFOkaIwikwJT09esWyXw/view?usp=sharing) | Reading Explorer 5 (Third Edition) / National Geographic Learning / Tiếng Anh / Giáo trình *(ảnh xoay ngang)* | **Tên:** Reading Explorer 5: Third Edition<br>**Tác giả:** National Geographic Learning<br>**Môn:** Tiếng Anh<br>**Loại:** Giáo trình — **Tình trạng:** Tốt | **Đúng 100%** |
| **6** | [ảnh](https://drive.google.com/file/d/1WHD0ZUAJ-_Noziy742H9iaQnC461SrRk/view?usp=sharing) | Tư duy hệ thống trong công việc / Steven Schuster / Kỹ năng mềm / Sách tham khảo | **Tên:** Tư duy hệ thống trong công việc<br>**Tác giả:** Steven Schuster<br>**Môn:** Kỹ năng mềm<br>**Loại:** Sách tham khảo — **Tình trạng:** Tốt | **Đúng 100%** |
| **7** | [ảnh](https://drive.google.com/file/d/1Fc2SNX4xNmY9eirKHHrHyoIplvqICn4L/view?usp=sharing) | Maturity: The Responsibility of Being Oneself — Trưởng thành: Chạm tới bầu trời nội tâm của bạn / Osho / Kỹ năng sống / Sách tham khảo | **Tên:** Maturity: The Responsibility of Being Oneself - Trưởng thành: Chạm tới bầu trời nội tâm của bạn<br>**Tác giả:** Osho<br>**Môn:** Kỹ năng sống<br>**Loại:** Sách tham khảo — **Tình trạng:** Tốt | **Đúng 100%** (trích xuất đầy đủ cả tên song ngữ Anh–Việt) |
| **8** | [ảnh](https://drive.google.com/file/d/1QN56KfCFm5mwDZDTmhtPjM4ldBm5N96a/view?usp=sharing) | Nhập môn Xử lý tín hiệu số / Nguyễn Lâm Đồng / Xử lý tín hiệu số / Giáo trình *(ảnh xoay ngang)* | **Tên:** XỬ LÝ TÍN HIỆU SỐ<br>**Tác giả:** NGUYỄN LÂM ĐỒNG<br>**Môn:** Xử lý tín hiệu số<br>**Loại:** Giáo trình — **Tình trạng:** Tốt | **Đúng một phần (80%)** — Bỏ sót 2 chữ *"Nhập môn"* trên tên sách khi ảnh xoay dọc 90° |
| **9** | [ảnh](https://drive.google.com/file/d/1U80HlfURf-lC5Th-A6WjVLU7AKYk0kUb/view?usp=sharing) | EQ Applied: Trí thông minh xúc cảm trong công việc / Justin Bariso / Kỹ năng mềm / Sách tham khảo | **Tên:** EQ APPLIED: TRÍ THÔNG MINH XÚC CẢM TRONG CÔNG VIỆC<br>**Tác giả:** Justin Bariso<br>**Môn:** Kỹ năng mềm<br>**Loại:** Sách tham khảo — **Tình trạng:** Tốt | **Đúng 100%** |
| **10** | [ảnh](https://drive.google.com/file/d/1XY1hTCMdWxbEJiczqW7iQslNp0MpWrfQ/view?usp=sharing) | Vật lí đại cương - Tập hai: Điện - Dao động - Sóng / Lương Duyên Bình, Dư Trí Công, Nguyễn Hữu Hồ / Vật lí đại cương / Giáo trình | **Tên:** Vật lí đại cương - Tập hai: Điện - Dao động - Sóng<br>**Tác giả:** Lương Duyên Bình, Dư Trí Công, Nguyễn Hữu Hồ<br>**Môn:** Vật lí đại cương<br>**Loại:** Giáo trình — **Tình trạng:** Tốt | **Đúng 100%** (liệt kê đầy đủ 3 đồng tác giả) |

### Tóm tắt định lượng & nhận xét
- **Tên tài liệu:** **9/10 đúng hoàn toàn** (90%), 1/10 thiếu cụm phụ *"Nhập môn"* ở ảnh #8.
- **Tác giả / Đơn vị biên soạn:** **10/10 chính xác** (100%), đọc tốt tiếng Việt có dấu, tiếng Anh và tiếng Nhật/Kanji.
- **Môn học & Loại tài liệu:** **10/10 hợp lý** (100%), phân biệt rõ *Giáo trình*, *Bài giảng in* và *Sách tham khảo*.
- **Khả năng chịu lỗi hướng ảnh:** Xử lý tốt ảnh chụp xoay ngang 90° (#2, #4, #5, #8).
- **Khuyến nghị vận hành:** Do AI vẫn có thể lược bớt từ phụ khi ảnh nghiêng/chữ nhỏ (#8), giao diện giữ nguyên cơ chế cho phép người dùng **kiểm tra và chỉnh sửa lại toàn bộ các trường trước khi đăng**.
