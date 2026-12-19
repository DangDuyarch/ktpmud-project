# Review chéo | Nhóm 26 góp ý Nhóm 33

**Dự án được góp ý:** PinkBook Manager  
**Nhóm góp ý:** Nhóm 26  

---

## Nhận xét chung

Chào nhóm 33, mình thấy hệ thống **PinkBook Manager** đã hoàn thiện khá đầy đủ các chức năng quản lý sách, bán hàng tại quầy, nhập kho, sơ đồ kệ và chấm công. Tuy nhiên, qua quá trình trải nghiệm và kiểm tra, nhóm mình có một số góp ý để hệ thống hoàn thiện hơn:

---

## Các vấn đề và góp ý chi tiết

### 1. Dữ liệu 50 cuốn sách mẫu bị reset khi khởi động lại server
* **Mô tả vấn đề:** Khi tiến hành sửa giá hoặc tên của 50 cuốn sách mẫu (`S001–S050`) xong, mỗi lần mở lại server là dữ liệu bị reset. Nguyên nhân là do khi khởi động, server tự động ghi đè lại tên, thể loại và giá bán về đúng dữ liệu cứng trong `server/book_catalog.js`.
* **Gợi ý khắc phục:** Chỉ chạy seed dữ liệu mẫu khi bảng sách còn trống (hoặc kiểm tra nếu mã sách đã tồn tại thì bỏ qua, không ghi đè).

### 2. Hủy hóa đơn làm sai lệch số lượng sách trên từng kệ
* **Mô tả vấn đề:** Lúc bán tại quầy, hàng được trừ từ các kệ đang có sách. Tuy nhiên, khi bấm **"Hủy hóa đơn"**, hệ thống luôn hoàn trả toàn bộ sách về kệ đầu tiên, làm lệch số lượng tồn kho giữa các kệ.
* **Gợi ý khắc phục:** Lưu vết chi tiết kệ đã xuất hàng theo từng dòng hóa đơn để khi hủy hóa đơn có thể hoàn trả chính xác về đúng kệ ban đầu.

### 3. File xuất Excel chứa dữ liệu thô, khó đọc và lộ cột mật khẩu
* **Mô tả vấn đề:** Chức năng xuất Excel đã chạy được, nhưng ngoài 2 sheet tổng hợp chấm công, file xuất nguyên 15 bảng dữ liệu thô trong cơ sở dữ liệu với tên cột tiếng Anh, nhiều cột chứa chuỗi JSON chưa tách định dạng (chi tiết đơn, lịch sử...) và đặc biệt có cả cột mật khẩu mã hóa (`password`) trong bảng `users`. Điều này khiến người dùng phổ thông rất khó đọc, khó đối chiếu và tiềm ẩn rủi ro bảo mật.
* **Gợi ý khắc phục:** Loại bỏ hoàn toàn cột nhạy cảm (`password`) khi xuất file; chuyển sang định dạng báo cáo tiếng Việt thân thiện, tách các trường JSON thành cột rõ ràng hoặc chỉ xuất các sheet nghiệp vụ cần thiết.

### 4. Cách tính công chưa sát thời gian thực tế và thiếu giao diện quản lý chấm công
* **Về cách tính công:** Hệ thống gán cứng `0.5` hoặc `1` công ngay lúc nhân viên bấm giờ vào (*check-in*) và không tính lại theo khoảng thời gian làm thực tế khi bấm giờ ra (*check-out*). Vì vậy, dù nhân viên chỉ chấm vào rồi 1 phút sau chấm ra vẫn được tính `0.5` hoặc `1` công.
* **Về giao diện quản lý:** Tài khoản **Chủ cửa hàng** chưa có mục **Chấm công** riêng (phần xếp ca đang nằm ghép dưới tab *Nhân viên*) và chưa có chức năng điều chỉnh, xác nhận hay duyệt giờ vào/ra và số công thực tế cho nhân viên.
* **Gợi ý khắc phục:** Tính lại số công dựa trên chênh lệch thời gian giữa *check-in* và *check-out* theo ca quy định; tách riêng mục **Chấm công** cho Chủ cửa hàng kèm chức năng duyệt/điều chỉnh công.