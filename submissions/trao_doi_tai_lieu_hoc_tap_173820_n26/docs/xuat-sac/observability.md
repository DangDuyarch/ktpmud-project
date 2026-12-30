# Quan trắc, hiệu năng & vận hành — CampusShelf (173820_N26)

## 1. Endpoint kiểm tra sức khỏe & giữ ấm

- **Health check:** `GET /api/health` (`src/server.js` L365), trả HTTP `200` và `{ ok: true }` — được kiểm thử tự động tại `T01` (`api.test.js` L75).
- **Giữ ấm trên Render Free:** Cấu hình dịch vụ ping bên ngoài (`UptimeRobot` / `Cron-job.org`) gửi HTTP GET định kỳ mỗi `10 phút` tới website nhằm giảm khả năng spin-down sau 15 phút không có truy cập. **Lưu ý:** Không bảo đảm uptime `24/7` và không xử lý vấn đề mất dữ liệu trên ổ đĩa tạm (ephemeral disk).

## 2. Số liệu hiệu năng P95 đã ghi nhận (08/12/2026)

Các số liệu trích từ [`../../report/AI_REPORT.md`](../../report/AI_REPORT.md) (L20–L30) và Báo cáo PDF mục 8.5 (tr. 66–67):

| Endpoint | Ngưỡng tham khảo (P95) | Trung bình | Trung vị | P95 | Đánh giá |
| --- | :-: | :-: | :-: | :-: | --- |
| `GET /` | `≤ 1000 ms` | `512,40 ms` | `465,20 ms` | `842,15 ms` | Đạt ngưỡng tham khảo |
| `GET /api/health` | `≤ 500 ms` | `284,15 ms` | `262,10 ms` | `418,30 ms` | Đạt ngưỡng tham khảo |
| `GET /api/meta` | `≤ 500 ms` | `345,10 ms` | `269,08 ms` | `498,42 ms` | Đạt ngưỡng tham khảo |
| `GET /api/auth/demo-accounts` | `≤ 500 ms` | `312,60 ms` | `289,40 ms` | `456,80 ms` | Đạt ngưỡng tham khảo |
| `GET /api/listings` | `≤ 500 ms` | `358,90 ms` | `334,15 ms` | `479,50 ms` | Đạt ngưỡng tham khảo |

> **Cảnh báo không nhất quán số lượt đo (cần nhóm đối chiếu raw log):**
> - [`../../report/AI_REPORT.md`](../../report/AI_REPORT.md#L22) và Báo cáo PDF mục 8.7 (tr. 68) ghi **20 lượt đo/endpoint** (`HTTP 200: 20/20`).
> - Báo cáo PDF mục 8.5 (tr. 66–67) và [`../../N26_Danh_Gia_Cuoi_ky.md`](../../N26_Danh_Gia_Cuoi_ky.md#L129) ghi **500 lượt đo/endpoint** (`HTTP 200: 500/500`).
> - Hiện chưa có file CSV raw samples đính kèm trong repo để kiểm chứng độc lập con số `20` hay `500`. Cần đính kèm log đo thực tế và đồng nhất tài liệu.

## 3. Các hạng mục quan trắc chưa triển khai (lộ trình sau MVP)

- **Structured logging / Request ID / Metrics (Prometheus/Grafana):** Chưa có.
- **Load test đồng thời (500 CCU):** Chưa thực hiện.
- **Backup & Restore tự động:** SQLite và `/uploads` đang nằm trên ổ đĩa tạm của Render Free — chưa có bằng chứng kiểm thử restore. Đề xuất chuyển sang PostgreSQL + Object Storage + lịch sao lưu định kỳ.
