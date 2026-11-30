# Test Report v1 — CampusShelf: Hệ thống trao đổi tài liệu học tập sinh viên (nhóm N26, lớp 173820)

## 1. Thông tin chung

| Mục | Nội dung |
|---|---|
| Sản phẩm | CampusShelf — web trao đổi tài liệu học tập sinh viên (Node.js + Express, SQLite, giao diện HTML/JS thuần) |
| Nhóm / lớp | N26 / 173820 |
| Phiên bản được kiểm thử | Mã nguồn trong `submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src` trên repository nhóm `ktpmud-project`, ngày 30/11/2026 |
| Ngày kiểm thử | 30/11/2026 |
| Hình thức kiểm thử | Kiểm thử tự động tầng API (hộp đen qua HTTP), chạy bằng một lệnh `npm test` |
| Hạn nộp | 23:59 ngày 30/11 |

## 2. Phạm vi kiểm thử

**Trong phạm vi** (kiểm thử chức năng, hộp đen, qua API của máy chủ): đăng ký, đăng nhập, đăng xuất và hồ sơ cá nhân; đăng, sửa, ẩn, xóa tài liệu; tìm kiếm, lọc và sắp xếp (kể cả theo khoảng cách GPS); nhu cầu tìm tài liệu và gợi ý theo đề cương; yêu cầu trao đổi và hẹn gặp; chat và thông báo; đánh giá; báo cáo vi phạm và trang quản trị; xử lý lỗi cơ bản (nhập sai, thiếu quyền, đăng nhập sai nhiều lần).

**Ngoài phạm vi ở v1:**
- Giao diện người dùng (`public/`): chưa có kiểm thử tự động, chưa kiểm thử thủ công theo kịch bản.
- Nhận diện ảnh bìa và trích từ khóa bằng AI thật: cần khóa Gemini và gọi dịch vụ ngoài. v1 chỉ kiểm tra trường hợp chưa cấu hình khóa.
- Kiểm thử hiệu năng và tải lớn; kiểm thử bảo mật chuyên sâu (thuộc báo cáo bảo mật nộp 7/12).
- Gửi email xác thực thật (tính năng đang tắt theo thiết kế).
- Môi trường triển khai trên Render (lưu trữ tạm của gói miễn phí).

## 3. Môi trường và dữ liệu kiểm thử

| Thành phần | Giá trị |
|---|---|
| Hệ điều hành | Windows (máy thành viên nhóm) |
| Node.js | v24.22.1 (yêu cầu tối thiểu của dự án: Node.js 20) |
| Framework / thư viện | Express ^4.21.2, better-sqlite3 ^12.10.0, multer ^1.4.5-lts.1, dotenv ^18.0.10 (theo `package.json`) |
| Công cụ chạy test | Bộ chạy test có sẵn của Node.js (`node --test`), không cần cài thêm thư viện |
| Tệp test | `src/test/api.test.js` (35 test case) |
| Lệnh chạy | `npm test` |

**Cách kiểm thử chạy:** mỗi lần chạy, bộ test tự khởi động một máy chủ thật ở cổng ngẫu nhiên, gọi API bằng `fetch`, rồi tắt máy chủ và xóa dữ liệu tạm. CSDL SQLite và thư mục ảnh tải lên là thư mục tạm (biến `DB_PATH`, `UPLOAD_DIR`), nên không ghi đè dữ liệu thật hay dữ liệu của thành viên khác.

**Cấu hình riêng cho test:** `EMAIL_VERIFICATION=off`, `GEMINI_API_KEY` để trống (tắt AI), `DEMO_MODE=true`, `ALLOWED_EMAIL_DOMAINS=*`. Giới hạn đăng ký theo IP được nâng từ 20 lên 1000 bằng biến `REG_LIMIT` chỉ trong lúc test (mặc định khi chạy thật vẫn là 20).

**Dữ liệu synthetic:** toàn bộ tài khoản (email dạng `*.test@example.com`), tài liệu, tin nhắn do bộ test tự tạo trong CSDL tạm, mật khẩu giả lập chỉ dùng trong test. Không có thông tin người thật.

## 4. Phương pháp

Kiểm thử hộp đen tự động ở tầng API theo ba kỹ thuật:
- **Phân vùng tương đương:** dữ liệu hợp lệ và không hợp lệ (loại tài liệu, tình trạng, hình thức, trạng thái sai).
- **Phân tích giá trị biên:** tên 1 ký tự, mật khẩu ngắn, giá âm và giá quá lớn, số sao 6, tin nhắn trống, thời gian hẹn ở quá khứ.
- **Đoán lỗi và kiểm tra phân quyền:** gửi yêu cầu trùng, xử lý lại yêu cầu đã xử lý, người ngoài truy cập dữ liệu của người khác, token đã đăng xuất hoặc bị khóa, đăng nhập sai nhiều lần.

Mỗi test case ghi kết quả thực tế và trạng thái Pass hoặc Fail. Test case chưa chạy ghi Chưa chạy.

Mức nghiêm trọng của lỗi: Chặn (không dùng được luồng chính), Cao (sai dữ liệu hoặc sai quyền), Trung bình (sai xử lý nhưng có cách tránh), Thấp (câu chữ, thông báo).

## 5. Danh sách test case

Ảnh bằng chứng (kết quả chạy `npm test`) đặt trong `report/evidence/`.

### 5.1 Hệ thống, đăng ký, đăng nhập và hồ sơ

| ID | Kịch bản và dữ liệu | Kết quả mong đợi | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-01 | Gọi `GET /api/health` | Trả 200, `ok` là true | Đúng như kết quả mong đợi | Pass |
| TC-02 | Đăng ký với tên 1 ký tự; email sai định dạng; mật khẩu 3 ký tự; mã sinh viên chứa dấu cách | Cả 4 trường hợp bị từ chối (400) | Đúng như kết quả mong đợi | Pass |
| TC-03 | Đăng ký, rồi đăng nhập đúng; đăng nhập sai mật khẩu; đăng ký lại cùng email | Đăng nhập đúng trả token; sai mật khẩu 401; email trùng 409 | Đúng như kết quả mong đợi | Pass |
| TC-04 | Đăng nhập sai mật khẩu liên tiếp (tối đa 15 lần) với cùng một email | Sau một số lần bị chặn (429) | Đúng như kết quả mong đợi | Pass |
| TC-05 | Đăng xuất bằng token hợp lệ, rồi dùng lại token đó | Đăng xuất 200; token cũ gọi `/api/me` trả 401 | Đúng như kết quả mong đợi | Pass |
| TC-06 | Gọi `GET /api/me` không kèm token | Trả 401 | Đúng như kết quả mong đợi | Pass |
| TC-07 | Cập nhật hồ sơ (tên, khoa, SĐT, ẩn SĐT); thử SĐT sai, tên 1 ký tự, mã sinh viên sai | Dữ liệu hợp lệ lưu được; dữ liệu sai bị từ chối (400) và hồ sơ không bị hỏng | Đúng như kết quả mong đợi | Pass |
| TC-08 | Đổi mật khẩu: sai mật khẩu cũ; mật khẩu mới ngắn; đổi đúng; rồi đăng nhập bằng mật khẩu cũ và mới | Hai trường hợp sai bị 400; đổi đúng 200, phiên hiện tại được giữ; mật khẩu cũ 401, mật khẩu mới 200 | Đúng như kết quả mong đợi | Pass |

### 5.2 Tài liệu: đăng, tìm kiếm, sửa, ẩn, xóa

| ID | Kịch bản và dữ liệu | Kết quả mong đợi | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-09 | Đăng tài liệu hợp lệ rồi tìm theo tên; đăng tài liệu thiếu tên | Đăng được (201) và tìm thấy; thiếu tên bị từ chối (400) | Đúng như kết quả mong đợi | Pass |
| TC-10 | Đăng tài liệu với loại, tình trạng, hình thức không hợp lệ; giá âm; giá vượt mức; không có token | Từ chối (400); không token 401 | Đúng như kết quả mong đợi | Pass |
| TC-11 | Tạo 3 tài liệu cùng môn (2 "Bán", 1 "Tặng" nhập giá 999) rồi lọc theo hình thức, giá tối đa, loại, tình trạng, điểm hẹn, sắp xếp giá tăng dần | Mỗi bộ lọc ra đúng tài liệu; tài liệu "Tặng" có giá 0; thứ tự giá không giảm | Đúng như kết quả mong đợi | Pass |
| TC-12 | Sắp xếp theo khoảng cách (`sort=near`) với tọa độ gần điểm hẹn "Cổng Parabol" | Mỗi kết quả có `distance`; khoảng cách tăng dần, tài liệu gần nhất đứng đầu | Đúng như kết quả mong đợi | Pass |
| TC-13 | Chủ bài ẩn tài liệu; người lạ, người chưa đăng nhập, chủ bài xem chi tiết; `mine=1` có và không có token; id không tồn tại; hiện lại | Người lạ 404, chủ bài 200; `mine=1` không token 401; id sai 404; hiện lại thì xem được | Đúng như kết quả mong đợi | Pass |
| TC-14 | Người khác sửa và xóa bài của chủ; chủ sửa, ẩn, xóa; sửa sau khi xóa | Người khác 403; chủ sửa 200; bài ẩn không hiện công khai; xóa 200; sửa sau xóa 404 | Đúng như kết quả mong đợi | Pass |

### 5.3 Nhu cầu tìm tài liệu và gợi ý theo đề cương

| ID | Kịch bản và dữ liệu | Kết quả mong đợi | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-15 | Đăng nhu cầu (tiêu đề trống, rồi hợp lệ); liệt kê; người khác đóng hộ; trạng thái sai; id không tồn tại; người khác đăng đúng tài liệu đang tìm; chủ nhu cầu đóng | Tiêu đề trống 400; người khác đóng 403; trạng thái sai 400; id sai 404; chủ nhu cầu nhận thông báo; đóng xong nhu cầu biến khỏi danh sách | Đúng như kết quả mong đợi | Pass |
| TC-16 | Gợi ý theo đề cương khi không có khóa AI (văn bản 2 ký tự, rồi văn bản khớp một tài liệu); gọi nhận diện ảnh bìa có và không có token | Văn bản quá ngắn 400; văn bản hợp lệ trả `ai` là false và có tài liệu khớp; ảnh bìa khi chưa cấu hình khóa 503; không token 401 | Đúng như kết quả mong đợi | Pass |

### 5.4 Yêu cầu trao đổi và hẹn gặp

| ID | Kịch bản và dữ liệu | Kết quả mong đợi | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-17 | Luồng chính: chủ tự gửi yêu cầu cho bài của mình; người nhận gửi; gửi trùng; người nhận tự chấp nhận; chủ chấp nhận rồi hoàn tất | Tự gửi 400; gửi lần đầu 201; trùng 409; người nhận tự chấp nhận 403; chấp nhận và hoàn tất 200 | Đúng như kết quả mong đợi | Pass |
| TC-18 | Gửi yêu cầu cho tài liệu không tồn tại và tài liệu đã ẩn; trạng thái sai; người ngoài xử lý; hoàn tất khi chưa chấp nhận; xem danh sách yêu cầu | 404; 409; 400; người ngoài 404; hoàn tất sớm 409; danh sách có yêu cầu ở trạng thái "Chờ phản hồi" | Đúng như kết quả mong đợi | Pass |
| TC-19 | Chủ từ chối yêu cầu rồi cố chấp nhận lại; chủ hủy hộ; người gửi hủy khi còn chờ | Từ chối 200, xử lý lại 409; chủ hủy hộ 403; người gửi hủy 200 | Đúng như kết quả mong đợi | Pass |
| TC-20 | Hai người cùng xin một tài liệu; chủ chấp nhận và hoàn tất yêu cầu của người thứ nhất; người thứ ba xin thêm | Tài liệu thành "Đã trao đổi"; yêu cầu của người thứ hai tự chuyển "Đã từ chối"; người thứ ba bị 409 | Đúng như kết quả mong đợi | Pass |
| TC-21 | Người nhận đặt SĐT và bỏ ẩn; chủ xem danh sách trước và sau khi chấp nhận; sau đó người nhận bật ẩn lại | SĐT chỉ hiện cho đối phương sau khi chấp nhận và khi không ẩn; bật ẩn thì mất | Đúng như kết quả mong đợi | Pass |
| TC-22 | Hẹn gặp: đề xuất khi chưa chấp nhận; sau chấp nhận thử thời gian sai, quá khứ, địa điểm 1 ký tự, người ngoài; đề xuất hợp lệ; người đề xuất tự xác nhận; bên kia xác nhận, xác nhận lại, hủy | Chưa chấp nhận 409; dữ liệu sai 400; người ngoài 404; tự xác nhận 403; bên kia xác nhận 200; xác nhận lại 409; hủy lịch đã xác nhận 200, hủy lần hai 409 | Đúng như kết quả mong đợi | Pass |

### 5.5 Chat và thông báo

| ID | Kịch bản và dữ liệu | Kết quả mong đợi | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-23 | Mở hội thoại từ yêu cầu; gửi tin nhắn; gửi tin trống; bên kia đọc; người ngoài đọc | Gửi 201; tin trống 400; bên kia đọc được nội dung; người ngoài 404 | Đúng như kết quả mong đợi | Pass |
| TC-24 | Mở hội thoại từ tài liệu của chính mình và tài liệu không tồn tại; gửi 2 tin; xem số tin chưa đọc; mở hội thoại | Tự nhắn 400; tài liệu sai 404; chưa đọc đúng 2 và có tin cuối; sau khi mở còn 0 | Đúng như kết quả mong đợi | Pass |
| TC-25 | Gửi yêu cầu trao đổi rồi xem thông báo của chủ; bấm "đọc tất cả"; gọi thông báo không token | Chủ có thông báo chưa đọc; sau "đọc tất cả" còn 0; không token 401 | Đúng như kết quả mong đợi | Pass |
| TC-26 | Mở kênh SSE `/api/stream` với token sai và token đúng | Token sai 401; token đúng 200 và kiểu nội dung `text/event-stream` | Đúng như kết quả mong đợi | Pass |

### 5.6 Đánh giá

| ID | Kịch bản và dữ liệu | Kết quả mong đợi | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-27 | Đánh giá khi chưa hoàn tất; sau hoàn tất đánh giá 6 sao, 4 sao, rồi 5 sao lần hai | Chưa hoàn tất 409; 6 sao 400; 4 sao 201, điểm uy tín 4 và 1 lượt; lần hai 409 | Đúng như kết quả mong đợi | Pass |
| TC-28 | Xem trang đánh giá công khai của người dùng tồn tại và không tồn tại | 200 kèm danh sách đánh giá; id sai 404 | Đúng như kết quả mong đợi | Pass |

### 5.7 Báo cáo vi phạm và quản trị

| ID | Kịch bản và dữ liệu | Kết quả mong đợi | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-29 | Sinh viên thường và quản trị viên gọi `GET /api/admin/users` | Sinh viên 403; quản trị viên 200 | Đúng như kết quả mong đợi | Pass |
| TC-30 | Báo cáo bài vi phạm (lý do trống, rồi hợp lệ, rồi báo trùng); sinh viên xử lý; admin gỡ bài; admin xử lý lại | Lý do trống 400; báo trùng 409; sinh viên xử lý 403; admin gỡ 200, bài biến khỏi danh sách; xử lý lần hai 409 | Đúng như kết quả mong đợi | Pass |
| TC-31 | Báo cáo bài không tồn tại; báo cáo chung không gắn bài; admin dùng thao tác "gỡ bài" cho báo cáo không gắn bài, thao tác không hợp lệ, id không tồn tại, "đã xử lý" hai lần | 404; tạo được (201); gỡ bài 400; thao tác sai 400; id sai 404; xử lý lần đầu 200, lần hai 409 | Đúng như kết quả mong đợi | Pass |
| TC-32 | Admin gỡ tài liệu, chủ bài thử sửa, rồi khôi phục; người không phải admin và trạng thái sai | Không phải admin 403; trạng thái sai 400; gỡ 200 và bài biến mất; chủ sửa bài bị gỡ 403; khôi phục thì hiện lại | Đúng như kết quả mong đợi | Pass |
| TC-33 | Admin khóa tài khoản; dùng token cũ; đăng nhập; mở khóa; đăng nhập lại | Khóa 200; token cũ 401; đăng nhập khi khóa 403; mở khóa 200; đăng nhập lại 200 | Đúng như kết quả mong đợi | Pass |
| TC-34 | Xem tổng quan quản trị (không token, sinh viên, admin); khóa chính mình, admin khác, người không tồn tại; trạng thái khóa sai | Không token 401; sinh viên 403; admin xem 200 có số liệu và danh sách báo cáo; tự khóa 400; khóa admin khác 403; id sai 404; trạng thái sai 400 | Đúng như kết quả mong đợi | Pass |

### 5.8 Tiện ích

| ID | Kịch bản và dữ liệu | Kết quả mong đợi | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-35 | Gọi API không tồn tại; mở trang chủ `/` | API sai trả 404 dạng JSON; trang chủ trả 200, kiểu `text/html`, có header `X-Content-Type-Options: nosniff` | Đúng như kết quả mong đợi | Pass |

## 6. Kết quả tổng hợp

| Nhóm chức năng | Số TC | Pass | Fail | Chưa chạy | Tỷ lệ Pass |
|---|---|---|---|---|---|
| Hệ thống, đăng ký, đăng nhập và hồ sơ | 8 | 8 | 0 | 0 | 100% |
| Tài liệu: đăng, tìm kiếm, sửa, ẩn, xóa | 6 | 6 | 0 | 0 | 100% |
| Nhu cầu tìm tài liệu và gợi ý theo đề cương | 2 | 2 | 0 | 0 | 100% |
| Yêu cầu trao đổi và hẹn gặp | 6 | 6 | 0 | 0 | 100% |
| Chat và thông báo | 4 | 4 | 0 | 0 | 100% |
| Đánh giá | 2 | 2 | 0 | 0 | 100% |
| Báo cáo vi phạm và quản trị | 6 | 6 | 0 | 0 | 100% |
| Tiện ích | 1 | 1 | 0 | 0 | 100% |
| **Tổng** | **35** | **35** | **0** | **0** | **100%** |

Kết quả lệnh `npm test`: 35 test, 35 pass, 0 fail.

## 7. Danh sách lỗi phát hiện

Không có lỗi sản phẩm nào được ghi nhận trong lần chạy v1: cả 35 test case cho kết quả đúng như mong đợi.

Trong lúc dựng bộ test, nhóm gặp hai lỗi thuộc **script kiểm thử** (không phải lỗi sản phẩm) và đã sửa:

| Mã | Mô tả | Nguyên nhân | Mức | Trạng thái |
|---|---|---|---|---|
| S-01 | `npm test` báo `Cannot find module '...\test'` trên Node 24 | Script ban đầu trỏ vào thư mục `test/`, Node 24 hiểu là một module | Thấp | Đã sửa: script trỏ thẳng `node --test test/api.test.js` |
| S-02 | Sau khi chạy xong, bước dọn dẹp báo `EPERM` trên Windows | Máy chủ chưa tắt hẳn nên còn giữ file CSDL tạm | Thấp | Đã sửa: chờ máy chủ thoát rồi mới xóa thư mục tạm |

Nếu phát hiện lỗi sản phẩm ở các lần kiểm thử sau, nhóm bổ sung vào bảng với các cột: mã lỗi, test case liên quan, các bước tái hiện, mức nghiêm trọng, người sửa (MSSV), trạng thái.

## 8. Truy vết yêu cầu sang test case

| User story / chức năng | Test case |
|---|---|
| US-01, US-02: đăng ký, đăng nhập, phiên đăng nhập, giới hạn đăng nhập sai | TC-02 đến TC-06 |
| US-03: hồ sơ cá nhân, đổi mật khẩu | TC-07, TC-08 |
| US-04: AI nhận diện ảnh bìa | TC-16 (chỉ kiểm tra khi chưa cấu hình khóa; chưa kiểm thử AI thật) |
| US-05: đăng, sửa, ẩn/hiện, xóa tài liệu | TC-09, TC-10, TC-13, TC-14 |
| US-06, US-07: tìm kiếm, lọc, sắp xếp giá và khoảng cách; gợi ý theo đề cương | TC-11, TC-12, TC-16 |
| Nhu cầu tìm tài liệu và thông báo tài liệu phù hợp | TC-15 |
| US-08, US-09, US-10, US-12: gửi, chấp nhận, từ chối, hoàn tất, hủy yêu cầu | TC-17 đến TC-20 |
| Hẹn gặp; chia sẻ SĐT sau khi chấp nhận | TC-21, TC-22 |
| US-11: chat 1–1, tin chưa đọc, SSE; thông báo | TC-23 đến TC-26 |
| US-13: đánh giá sao, điểm uy tín | TC-27, TC-28 |
| US-14: lịch sử trao đổi | TC-18, TC-20 (qua danh sách yêu cầu; chưa kiểm thử giao diện tab "Lịch sử") |
| US-15: quản trị người dùng, khóa/mở khóa | TC-29, TC-33, TC-34 |
| US-16, US-17: báo cáo vi phạm, gỡ bài, kiểm duyệt | TC-30 đến TC-32 |
| Yêu cầu phi chức năng cơ bản (phân quyền, header, API lỗi) | TC-29, TC-35 |

## 9. Rủi ro, hạn chế và kế hoạch sau v1

- Bộ test v1 chỉ kiểm tra tầng API. Giao diện (`public/`) chưa có kiểm thử tự động; nhóm dự kiến kiểm thử thủ công các kịch bản chính trên giao diện và bổ sung vào báo cáo v2.
- Chưa kiểm thử AI thật (nhận diện ảnh bìa, trích từ khóa) vì cần khóa Gemini; nhóm đánh giá độ chính xác AI ở Tuần 13.
- Test SSE mới kiểm tra mở được luồng với token hợp lệ, chưa kiểm tra sự kiện đẩy tức thời tới trình duyệt.
- Chưa đo độ phủ mã, hiệu năng với dữ liệu lớn, và chưa kiểm thử bảo mật chuyên sâu (token lưu ở `localStorage`, SSE truyền token qua query string đã nêu trong README).
- Trên Render gói miễn phí, CSDL và ảnh có thể mất khi dịch vụ khởi động lại; bộ test chạy trên CSDL tạm nên không phản ánh rủi ro này.
- Lỗi mức Chặn và Cao được sửa trước code freeze; lỗi mức Thấp ghi vào backlog nếu hết thời gian.

## 10. Kết luận v1

Trong lần kiểm thử v1, nhóm đã chạy đủ 35 test case tự động ở tầng API; cả 35 test case Pass, không có test Fail và không có test còn bỏ ngỏ. Các luồng chính (đăng ký và đăng nhập, đăng và tìm tài liệu, gửi, chấp nhận và hoàn tất yêu cầu trao đổi, hẹn gặp, chat, đánh giá, báo cáo vi phạm và quản trị) cùng các ca lỗi và phân quyền đều hoạt động đúng với mô tả. Phạm vi v1 mới là kiểm thử tự động tầng API; nhóm sẽ bổ sung kiểm thử giao diện, kiểm thử AI với khóa thật, và kiểm thử bảo mật ở báo cáo nộp ngày 7/12.
