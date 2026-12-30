# Trạng thái CI/CD — CampusShelf (173820_N26)

## 1. Hiện trạng trung thực

- Repository **hiện chưa có** workflow GitHub Actions riêng chạy tự động `npm test` / lint / security scan trong thư mục của Nhóm 26 (CI duy nhất khi nộp PR là bot kiểm tra cấu trúc thư mục nộp bài của `fossbk-spec/ktpmud-project`).
- Toàn bộ kiểm thử API (`35/35 Pass`) hiện được chạy thủ công tại máy thành viên bằng lệnh:
  ```bash
  cd submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src
  npm install
  npm test
  ```
- **Không** gán nhãn *“CI đã xanh”* khi chưa có run GitHub Actions thực tế do nhóm kích hoạt trên repo.

## 2. Quy trình GitHub Actions đề xuất (sau Tuần 15)

Dưới đây là cấu hình mẫu (để nhóm copy vào `.github/workflows/ci-n26.yml` trên **fork riêng** nếu muốn bật kiểm thử tự động — không đặt ngoài `submissions/` khi mở PR vào repo môn học):

```yaml
name: CampusShelf N26 CI

on:
  push:
    branches: [main]
    paths: ["submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/**"]
  pull_request:
    paths: ["submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/**"]

jobs:
  api-test:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
      - run: npm ci
      - run: npm test
      - run: npm audit --audit-level=high || true
```

## 3. Hạn chế liên quan đến CD (triển khai)

- Website được triển khai trên **Render Free** (https://ktpmud-hethongtraodoitailieusinhvienv3.onrender.com/). Chưa có pipeline rollback tự động, migration DB bền vững (PostgreSQL) hay kiểm thử smoke test sau deploy.
