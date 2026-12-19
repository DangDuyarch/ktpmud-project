# Bảng phân công và đóng góp — nhóm 26

Repo công khai nên thành viên được ghi bằng mã `TV1–TV3` và tài khoản GitHub; bảng ánh xạ sang họ tên, MSSV nằm trong bài PDF nộp trên MS Teams / hệ thống chấm bài.

| Mã | GitHub | Vai trò chính |
|---|---|---|
| TV1 | [`DangDuyarch`](https://github.com/DangDuyarch) | Phân tích nghiệp vụ (BA), khảo sát, SRS/BDD/RTM, biên tập báo cáo, tổng hợp nộp PR |
| TV2 | [`nguyenhoangsonc2-afk`](https://github.com/nguyenhoangsonc2-afk) | Backend, thiết kế hệ thống & CSDL, tích hợp Gemini API, bảo mật BE, triển khai Render |
| TV3 | [`dbquy`](https://github.com/dbquy) | Frontend (`public/`), dữ liệu mẫu, kiểm thử API & giao diện, hướng dẫn sử dụng & slide |

## Phân công theo giai đoạn

| Giai đoạn / sản phẩm | TV1 | TV2 | TV3 |
|---|---|---|---|
| Chọn đề tài, xác định vấn đề, bảng phạm vi In/Out-of-Scope | **Chính** | Hỗ trợ | Hỗ trợ |
| Khảo sát nhu cầu trước phát triển (18 phản hồi Google Forms, tháng 10/2026) | **Chính** | Hỗ trợ | Hỗ trợ |
| SRS: 11 nhóm FR, 10 nhóm NFR (ISO/IEC 25010), 17 User Stories, kịch bản BDD, RTM | **Chính** ([`b71e94f`](https://github.com/DangDuyarch/ktpmud-project/commit/b71e94f5965fb0d1aacd66a227ca4991e89dc393)) | Hỗ trợ (đối chiếu API/DB) | Hỗ trợ (đối chiếu UI) |
| Sơ đồ phân cấp chức năng, Use Case, DFD mức 0–1 | **Chính** | Hỗ trợ | Hỗ trợ |
| Kiến trúc hệ thống C4 (C1–C2), quyết định chuyển Modular Monolith, ERD & Data Dictionary | Hỗ trợ (tài liệu hóa C4) | **Chính** ([`389df6d`](https://github.com/DangDuyarch/ktpmud-project/commit/389df6d4aefa55e5ce639263c73be09523cade8b)) | Hỗ trợ (đối chiếu luồng FE) |
| Backend (`server.js`, `scripts/create-admin.js`): SQLite WAL, Auth/RBAC, SSE realtime, Gemini API | | **Chính** ([`39c37c3`](https://github.com/DangDuyarch/ktpmud-project/commit/39c37c34f2538e3d79b729699aa6bde3db278492)) | |
| Frontend (`public/index.html`, `app.js`, `styles.css`, `theme.css`, `fx.js`) & dữ liệu mẫu | | Hỗ trợ (ghép API) | **Chính** ([`39c37c3`](https://github.com/DangDuyarch/ktpmud-project/commit/39c37c34f2538e3d79b729699aa6bde3db278492)) |
| Kiểm thử tự động 35 test API (`src/test/api.test.js`, `npm test`), lập Báo cáo kiểm thử | | Hỗ trợ (rà soát bảo mật BE, đo P95) | **Chính** ([`8cfc5b9`](https://github.com/DangDuyarch/ktpmud-project/commit/8cfc5b902187fa7d68bb6f8c5cd784c555f1d692)) |
| Rà soát bảo mật 6 hạng mục (T01–T06) & đo hiệu năng P95 (500 lượt/endpoint trên Render) | | **Chính** | Hỗ trợ (kiểm thử kịch bản) |
| Triển khai Render (`ktpmud-hethongtraodoitailieusinhvienv3.onrender.com`) & cấu hình ping định kỳ | | **Chính** | Hỗ trợ (test bản deploy) |
| Khảo sát sau trải nghiệm sản phẩm (35 phản hồi, 29/11–09/12/2026) & tổng hợp định lượng/định tính | **Chính** ([Bảng khảo sát](https://docs.google.com/spreadsheets/d/1xAAzV5ldFnA0EEqvCRLGUhjgwFGmVk45dJ3MCOiRCP0/edit?resourcekey=&gid=700017518#gid=700017518)) | Hỗ trợ (thu thập mẫu) | Hỗ trợ (thu thập mẫu) |
| Tài liệu dự án (`README.md`, `AI_USAGE.md`, Hướng dẫn sử dụng PDF, Slide & kịch bản demo) | Hỗ trợ (`AI_USAGE.md`, rà soát nội dung) | **Chính** (`README.md`, [`e5cdcd5`](https://github.com/DangDuyarch/ktpmud-project/commit/e5cdcd5784d87b5e7499ce9067c7818fff1ea8ba)) | **Chính** (HDSD, Slide) |
| Báo cáo cuối kỳ & kiểm định câu trả lời theo rubric | **Chính** (biên tập, tổng hợp PR) | Phần kỹ thuật (CSDL, API, AI, bảo mật) | Phần UI/UX, kiểm thử & kết quả |

## Tỷ lệ đóng góp (nhóm tự đánh giá, thống nhất)

| Mã | Tỷ lệ | Lý giải phân bổ công việc |
|---|---|---|
| TV1 | 33% | Phụ trách toàn bộ mảng BA & đánh giá người dùng (khảo sát 2 vòng n = 18 và n = 35, SRS/BDD/RTM, sơ đồ nghiệp vụ, biên tập báo cáo & tổng hợp nộp nhánh `submit`); khối lượng công việc tài liệu lớn nhưng ít thể hiện qua số dòng code trên git |
| TV2 | 34% | Phụ trách phần lõi kỹ thuật: thiết kế kiến trúc/CSDL, toàn bộ Backend (`server.js`), tích hợp Gemini API, triển khai Render, rà soát bảo mật & đo hiệu năng P95 |
| TV3 | 33% | Phụ trách toàn bộ Frontend (`public/`), dữ liệu mẫu, xây dựng & thực thi bộ 35 test API tự động, báo cáo kiểm thử, tài liệu Hướng dẫn sử dụng và Slide |

## Bằng chứng trên git và tài liệu (cập nhật đến 19/12/2026)

| Mã | Phạm vi đóng góp thể hiện trên lịch sử & artifact | Liên kết bằng chứng |
|---|---|---|
| TV1 | Tài liệu SRS/Requirement ID, kiến trúc C4, `AI_USAGE.md`, khảo sát Google Forms/Sheets và tổng hợp nộp lên nhánh `submit` | [`b71e94f`](https://github.com/DangDuyarch/ktpmud-project/commit/b71e94f5965fb0d1aacd66a227ca4991e89dc393), [`e5cdcd5`](https://github.com/DangDuyarch/ktpmud-project/commit/e5cdcd5784d87b5e7499ce9067c7818fff1ea8ba), [Nhánh nộp `submit`](https://github.com/DangDuyarch/ktpmud-project/commits/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/), [Dữ liệu khảo sát](https://docs.google.com/spreadsheets/d/1xAAzV5ldFnA0EEqvCRLGUhjgwFGmVk45dJ3MCOiRCP0/edit?resourcekey=&gid=700017518#gid=700017518) |
| TV2 | Mã nguồn Backend (`server.js`, `scripts/create-admin.js`), ERD & Data Dictionary, `README.md`, cấu hình triển khai Render (phát triển trên repo nguồn và gộp vào nhánh nộp) | [Lịch sử commit repo phát triển](https://github.com/nguyenhoangsonc2-afk/KTPMUD_hethongtraodoitailieusinhvienv3/commits/main/), [`389df6d`](https://github.com/DangDuyarch/ktpmud-project/commit/389df6d4aefa55e5ce639263c73be09523cade8b), [`39c37c3`](https://github.com/DangDuyarch/ktpmud-project/commit/39c37c34f2538e3d79b729699aa6bde3db278492) |
| TV3 | Giao diện Frontend (`public/`), dữ liệu mẫu, bộ 35 test API (`src/test/api.test.js`) và Báo cáo kiểm thử (gộp vào nhánh nộp) | [Lịch sử commit repo phát triển](https://github.com/nguyenhoangsonc2-afk/KTPMUD_hethongtraodoitailieusinhvienv3/commits/main/), [`39c37c3`](https://github.com/DangDuyarch/ktpmud-project/commit/39c37c34f2538e3d79b729699aa6bde3db278492), [`8cfc5b9`](https://github.com/DangDuyarch/ktpmud-project/commit/8cfc5b902187fa7d68bb6f8c5cd784c555f1d692) |

## Giải trình minh bạch về lịch sử Git

- Số dòng code trên nhánh nộp không phản ánh đầy đủ công sức thực tế: tài liệu phân tích (SRS/BDD/RTM), khảo sát 2 vòng trên Google Forms/Sheets, tài liệu Hướng dẫn sử dụng và kiểm thử thủ công/UX không nằm hoàn toàn trong diff code.
- Trong quá trình làm việc, mã nguồn được phát triển trên repo [`nguyenhoangsonc2-afk/KTPMUD_hethongtraodoitailieusinhvienv3`](https://github.com/nguyenhoangsonc2-afk/KTPMUD_hethongtraodoitailieusinhvienv3/commits/main/), sau đó TV1 tổng hợp cùng bộ tài liệu để nộp lên nhánh `submit/trao_doi_tai_lieu_hoc_tap-173820_n26` của repo [`DangDuyarch/ktpmud-project`](https://github.com/DangDuyarch/ktpmud-project/commits/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/) qua các commit gộp (trong đó có [`39c37c3`](https://github.com/DangDuyarch/ktpmud-project/commit/39c37c34f2538e3d79b729699aa6bde3db278492)). Vì vậy trên nhánh nộp, tác giả push hiển thị tập trung ở tài khoản `DangDuyarch`.
- Phần nội dung, tài liệu hoặc mã nguồn có sử dụng công cụ AI hỗ trợ được khai báo rõ trong [`AI_USAGE.md`](AI_USAGE.md); thành viên phụ trách phần nào chịu trách nhiệm kiểm chứng và giải trình phần đó khi bảo vệ.
