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
