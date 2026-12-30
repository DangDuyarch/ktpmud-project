# Kiểm thử tự động & phạm vi bao phủ — CampusShelf (173820_N26)

- **Lệnh chạy tái lập:** `cd submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src && npm ci && npm test` (`node --test test/api.test.js`)
- **Môi trường chạy lại xác minh (30/12/2026):** Windows, Node.js `v24.22.1`, SQLite và thư mục upload tạm cô lập (`DB_PATH`, `UPLOAD_DIR`), `EMAIL_VERIFICATION=off`, `GEMINI_API_KEY` để trống.
- **Kết quả chạy thật (30/12/2026):** **35/35 Pass** (`0 Fail`, `0 Skipped`, thời gian `5.45s` với spec log và `4.65s` trong lần đo V8 coverage).
- **Minh chứng thô đã lưu trong repo:**
  - Log chạy `node --test`: [`../../report/evidence/test-coverage-2026-12-30.txt`](../../report/evidence/test-coverage-2026-12-30.txt)
  - Báo cáo V8 coverage JSON cho `src/server.js`: [`../../report/evidence/coverage-server-2026-12-30.json`](../../report/evidence/coverage-server-2026-12-30.json)

## 1. Số liệu V8 Coverage thật cho `src/server.js` (30/12/2026)

| Chỉ số | Kết quả đo thật | Ghi chú phương pháp |
| --- | :-: | --- |
| Số test case đạt | **`35 / 35` (100%)** | `node --test test/api.test.js` |
| Dòng mã thực thi được phủ (`lines`) | **`716 / 801` (`89,39%`)** | Thu trực tiếp V8 range coverage từ tiến trình con `src/server.js` |
| Hàm được phủ (`functions`) | **`104 / 124` (`83,87%`)** | Bao gồm route handler và hàm tiện ích bên trong `src/server.js` |

### Các cụm dòng chưa phủ & lý do thực tế

| Cụm dòng (`src/server.js`) | Nguyên nhân chưa phủ |
| --- | --- |
| `L350–351`, `L975–977` | Bộ lọc MIME ảnh & xử lý lỗi `LIMIT_FILE_SIZE` của `multer` (test chưa gửi multipart upload ảnh) |
| `L367–368`, `L371–373` | `GET /api/meta` và `GET /api/auth/demo-accounts` chưa có test riêng trong `api.test.js` |
| `L382–386`, `L402–403`, `L412`, `L416–421`, `L424–430`, `L439–440` | Nhánh xác thực email bằng mã 6 số (`EMAIL_VERIFICATION=code`) đang tắt mặc định |
| `L502`, `L504–505` | Nhánh biên khi tính khoảng cách Landmark |
| `L878–948` | Nhánh gọi trực tiếp Gemini API (`GEMINI_API_KEY` để trống khi chạy test offline) |
| `L972` | Nhánh trả file `public/index.html` cho route SPA `GET *` (T34 kiểm tra bằng đường dẫn khác/header) |

> *Lưu ý minh bạch:* Lệnh mặc định `node --test --experimental-test-coverage` báo bảng rỗng/100% giả tạo vì `api.test.js` spawn `server.js` thành tiến trình con và gọi `server.kill()`. Vì vậy nhóm đã thu V8 coverage thật trực tiếp từ tiến trình con (ghi chi tiết tại JSON trên) để báo cáo đúng số thật.

## 2. Danh mục đủ 35 hàm `test(...)` trong `src/test/api.test.js` (`540` dòng)

| STT | Dòng | Mô tả test case thực tế trong mã nguồn |
| :-: | :-: | --- |
| T01 | L75 | `health check` |
| T02 | L81 | `đăng ký, đăng nhập, từ chối sai mật khẩu và email trùng` |
| T03 | L92 | `API cần đăng nhập trả 401 khi không có token` |
| T04 | L96 | `đăng tài liệu rồi tìm thấy; thiếu tên bị từ chối` |
| T05 | L106 | `luồng trao đổi: gửi yêu cầu → chấp nhận → hoàn tất; chặn gửi trùng và tự gửi cho mình` |
| T06 | L121 | `phân quyền: sinh viên không vào được /api/admin, admin thì vào được` |
| T07 | L129 | `từ chối và hủy yêu cầu trao đổi; không xử lý lại yêu cầu đã xử lý` |
| T08 | L139 | `chat: gửi tin, người kia đọc được, tin trống bị từ chối, người ngoài không vào được` |
| T09 | L153 | `đánh giá sao: chỉ sau khi hoàn tất, 1–5 sao, mỗi người một lần, điểm uy tín cập nhật` |
| T10 | L169 | `sửa, ẩn, xóa tài liệu: chỉ chủ bài được phép` |
| T11 | L189 | `báo cáo vi phạm: admin gỡ bài thì bài biến khỏi danh sách; không xử lý báo cáo hai lần` |
| T12 | L207 | `admin khóa tài khoản: phiên cũ bị hủy, không đăng nhập được; mở khóa thì đăng nhập lại được` |
| T13 | L218 | `giới hạn đăng nhập sai: nhiều lần sai liên tiếp thì bị chặn (429)` |
| T14 | L230 | `đăng ký: dữ liệu sai bị từ chối (tên ngắn, email sai, mật khẩu ngắn, mã SV sai)` |
| T15 | L238 | `đăng xuất: token bị hủy ngay` |
| T16 | L245 | `hồ sơ: cập nhật tên/khoa/SĐT, ẩn SĐT, từ chối dữ liệu sai` |
| T17 | L258 | `đổi mật khẩu: sai mật khẩu cũ / mật khẩu mới ngắn bị từ chối; đổi xong dùng mật khẩu mới` |
| T18 | L269 | `trang đánh giá công khai của người dùng` |
| T19 | L280 | `tìm kiếm & lọc: hình thức, giá tối đa, loại, tình trạng, điểm hẹn, sắp xếp theo giá` |
| T20 | L299 | `sắp xếp theo khoảng cách GPS: có trường distance và tăng dần` |
| T21 | L312 | `đăng tài liệu: dữ liệu không hợp lệ bị từ chối` |
| T22 | L322 | `xem chi tiết & bài ẩn: người lạ không thấy, chủ bài thấy; mine=1 cần đăng nhập` |
| T23 | L339 | `admin kiểm duyệt tài liệu: gỡ, chủ bài không tự sửa được, khôi phục` |
| T24 | L355 | `nhu cầu tìm tài liệu: đăng, liệt kê, đóng; người khác không đóng hộ; có tài liệu khớp thì được báo` |
| T25 | L378 | `gửi yêu cầu: tài liệu không tồn tại (404), bị ẩn (409), trạng thái sai (400), người ngoài không xử lý được (404)` |
| T26 | L395 | `hoàn tất giao dịch: tài liệu thành Đã trao đổi, yêu cầu khác tự từ chối` |
| T27 | L408 | `số điện thoại chỉ lộ cho đối phương sau khi chấp nhận và khi không ẩn` |
| T28 | L422 | `hẹn gặp: chỉ khi đã chấp nhận, kiểm tra thời gian/địa điểm, bên kia xác nhận, hủy, người ngoài bị chặn` |
| T29 | L448 | `mở hội thoại từ tài liệu: không nhắn cho chính mình, tài liệu không có thì 404; tin chưa đọc được đếm rồi xóa khi đọc` |
| T30 | L464 | `thông báo: có thông báo khi nhận yêu cầu, đọc tất cả` |
| T31 | L476 | `báo cáo: tài liệu không tồn tại, báo cáo chung (không gắn bài), thao tác admin không hợp lệ` |
| T32 | L490 | `trang quản trị: tổng quan, danh sách người dùng, không khóa được chính mình / admin khác / người không tồn tại` |
| T33 | L510 | `gợi ý theo đề cương (không có khóa AI → so khớp từ khóa); nhận diện ảnh bìa báo chưa cấu hình` |
| T34 | L522 | `tiện ích: API không tồn tại trả 404 JSON, trang chủ phục vụ HTML, có header bảo mật` |
| T35 | L532 | `kênh SSE: token sai bị từ chối, token đúng mở được luồng sự kiện` |

## 3. Khoảng trống kiểm thử còn lại

- **Kiểm thử E2E giao diện (`src/public/`):** Chưa có Playwright/Cypress.
- **AI OCR & gợi ý thật:** Chưa benchmark với `GEMINI_API_KEY` thật và tập ảnh chuẩn có gán nhãn.
- **SSE đa trình duyệt:** `T35` chỉ xác nhận xác thực & mở kênh `text/event-stream`.
- **Tải đồng thời:** Chưa có load test 500 CCU.
- **Branch coverage:** Đã đo line & function coverage thật; chưa đo branch coverage tách riêng.
