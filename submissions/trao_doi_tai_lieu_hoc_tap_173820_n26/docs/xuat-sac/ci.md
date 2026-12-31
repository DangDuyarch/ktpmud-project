# CI — CampusShelf N26 — bổ sung mức Xuất sắc, mục 6
 
Mốc mã nguồn: [fd8009d](https://github.com/DangDuyarch/ktpmud-project/commit/fd8009d04f3137f78f4aed96f85f475e22fc41e9).
Môi trường CI: GitHub-hosted runner `ubuntu-latest`, Node.js 24. Ngày lập: 31/12/2026. Workflow chỉ kiểm thử, không triển khai và không thay đổi bản đang chạy trên Render.
 
## 1. Phạm vi và tách nhánh
 
PR nộp vào repo lớp chỉ được thay đổi thư mục riêng của nhóm. Để không sửa `main` hay workflow chung, nhóm dùng nhánh riêng [ci/n26](https://github.com/DangDuyarch/ktpmud-project/tree/ci/n26) trên repo `DangDuyarch/ktpmud-project`.
 
[Workflow riêng](https://github.com/DangDuyarch/ktpmud-project/blob/97c0d31127eab7c148204b5a92ca22f02211b143/.github/workflows/ci-n26.yml) chạy khi push lên nhánh này hoặc khi chạy tay, chỉ có quyền `contents: read`, không khai báo secret. Commit workflow [97c0d31](https://github.com/DangDuyarch/ktpmud-project/commit/97c0d31127eab7c148204b5a92ca22f02211b143) là con trực tiếp của [fd8009d](https://github.com/DangDuyarch/ktpmud-project/commit/fd8009d04f3137f78f4aed96f85f475e22fc41e9) và chỉ thêm một file workflow. 
 
## 2. Kết quả
 
GitHub Actions: [run #52804640133](https://github.com/DangDuyarch/ktpmud-project/actions/runs/52804640133) — lượt #5 của workflow **CampusShelf N26 CI**, kích hoạt bởi push commit `97c0d31` lên `ci/n26`, **trạng thái Success**. Job `API Tests (Node 24)` hoàn thành trong 13 giây, không xuất artifact.
 
| Bước | Nội dung | Kết quả trên GitHub Actions |
|---|---|---|
| Cài dependency | `npm ci --no-audit --no-fund` | PASS |
| Kiểm thử API | `node --test` với `test/api.test.js`, giới hạn 60 giây | PASS |
 
Kiểm chứng riêng, ngoài GitHub Actions (cùng mã `src`, Node.js `v22.22.0`):
 
- `npm ci && npm test`: 35/35 pass.
- `npm audit`: 1 cảnh báo mức *moderate* (`semver`), không có mức *high* trở lên. Workflow hiện không chạy bước này.
 
Coverage đo ngày 30/12/2026 được mô tả trong [test-coverage.md](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/docs/xuat-sac/test-coverage.md). CI này không đo coverage.
 
## 3. Tái hiện và giới hạn
 
```bash
git clone --branch ci/n26 https://github.com/DangDuyarch/ktpmud-project.git
cd ktpmud-project/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src
npm ci
npm test
```
 
Hướng dẫn cài đặt và chạy xem [README](https://github.com/DangDuyarch/ktpmud-project/blob/submit/trao_doi_tai_lieu_hoc_tap-173820_n26/submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/README.md).
 
- CI hiện chạy trên nhánh `ci/n26`; thay đổi ở nhánh nộp bài được đưa sang nhánh này để kiểm thử.
- Phạm vi hiện tại tập trung vào kiểm thử API. Lint, build Docker, kiểm thử giao diện (E2E), CD và rollback tự động là các bước có thể bổ sung sau.
