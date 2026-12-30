# Hồ sơ tài liệu — CampusShelf (Nhóm 173820_N26)

Thư mục `docs/` tổng hợp toàn bộ hồ sơ đối chiếu, truy vết, quyết định kiến trúc (ADR), sơ đồ draw.io và minh chứng theo cấu trúc chuẩn môn **Kỹ thuật phần mềm ứng dụng** (lớp `173820`, nhóm `N26`, đề tài `trao_doi_tai_lieu_hoc_tap` — **CampusShelf**).

- **Nhánh nộp bài:** `submit/trao_doi_tai_lieu_hoc_tap-173820_n26`
- **Thư mục trên GitHub:** [`submissions/trao_doi_tai_lieu_hoc_tap_173820_n26`](https://github.com/DangDuyarch/ktpmud-project/tree/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26)
- **Pull Request:** [`PR #86`](https://github.com/fossbk-spec/ktpmud-project/pull/86)
- **Sản phẩm triển khai:** https://ktpmud-hethongtraodoitailieusinhvienv3.onrender.com/

## Cấu trúc thư mục `docs/`

| Tệp / thư mục | Nội dung chính |
| --- | --- |
| [`CHECKLIST-DAT.md`](CHECKLIST-DAT.md) | Bảng tự kiểm mức **Đạt** (trung thực trạng thái đã kiểm / chưa kiểm / cần nhóm xác nhận) |
| [`BKT1-minh-chung.md`](BKT1-minh-chung.md) | Đối chiếu các yêu cầu BKT1 đến minh chứng công khai trong repo |
| [`RTM.md`](RTM.md) | Ma trận truy vết hai chiều hợp nhất (`FR/NFR → US → API → DB → Test Case`) |
| [`SRS.md`](SRS.md) | Đặc tả yêu cầu phần mềm (đồng bộ từ `report/SRS.md`) |
| [`kiem-thu.md`](kiem-thu.md) | Báo cáo kiểm thử API v1 (đồng bộ từ `report/test_report.md`) |
| [`thiet-ke-du-lieu.md`](thiet-ke-du-lieu.md) | Từ điển dữ liệu (đồng bộ từ `report/DATA_DICTIONARY.md`) |
| [`architecture/architecture.md`](architecture/architecture.md) | Tài liệu kiến trúc hệ thống (đồng bộ từ `report/ARCHITECTURE.md`) |
| [`adr/README.md`](adr/README.md) | Vị trí sơ đồ C4 (C1–C3) và 5 quyết định kiến trúc (ADR-001 đến ADR-005) |
| [`diagrams/`](diagrams/README.md) | Bộ 8 sơ đồ nguồn `.xml` (draw.io không nén), file gộp `CampusShelf_N26.xml` (8 tab) và `diagram_manifest.json` |
| [`xuat-sac/`](xuat-sac/README.md) | Hồ sơ bổ sung theo 8 hạng mục đánh giá **Xuất sắc** (OpenAPI 3.0, V8 coverage thật, RBAC, minh chứng + giới hạn công khai) |

## Tài liệu gốc liên quan ở thư mục nhóm

- [`../README.md`](../README.md) — Giới thiệu, phạm vi MVP, hướng dẫn cài đặt/chạy/test, lộ trình tuần 11–15
- [`../PHAN_BIEN.md`](../PHAN_BIEN.md) — Báo cáo phản biện cuối kỳ (3 câu, đồng bộ từ `N26_Phan_Bien_Cuoi_ky.md`)
- [`../AI_USAGE.md`](../AI_USAGE.md) — Khai báo sử dụng công cụ AI/GenAI theo quy trình Human-in-the-Loop
- [`../CONTRIBUTIONS.md`](../CONTRIBUTIONS.md) — Phân công, tỷ lệ đóng góp (`173820_n26_tv1`–`tv3`) và giải trình lịch sử Git
- [`../N26_Danh_Gia_Cuoi_ky.md`](../N26_Danh_Gia_Cuoi_ky.md) — Tự đánh giá 10 câu kiểm định cuối kỳ
- [`../N26_Phan_Bien_Cuoi_ky.md`](../N26_Phan_Bien_Cuoi_ky.md) — Phản biện, review chéo Nhóm N03, rủi ro bảo mật/AI và truy vết kết quả test
- [`../report/`](../report/) — Báo cáo PDF, Slide PDF, `SRS.md`, `ARCHITECTURE.md`, `C4_MODEL.md`, `ERD.md`, `DATA_DICTIONARY.md`, `TRACEABILITY.md`, `test_report.md`, `AI_REPORT.md`
