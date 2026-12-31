# Trạng thái CI/CD — CampusShelf (173820_N26)

## 1. Hiện trạng 

| Hạng mục | Trạng thái |
|---|---|
| File workflow | `.github/workflows/ci-n26.yml` trên nhánh `ci/n26` |
| Kích hoạt | Push lên nhánh `ci/n26`, hoặc chạy tay (`workflow_dispatch`) |
| Môi trường | `ubuntu-latest`, Node.js 24 |
| Kiểm thử API chạy ngoài GitHub Actions | `35/35 Pass` (Node.js `v22.22.0`) |
| `npm audit` (chạy ngoài CI) | 1 cảnh báo mức *moderate* (`semver`, ReDoS); không có mức *high* trở lên |

Chạy kiểm thử trên máy:

```bash
cd submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src
npm ci
npm test
```

## 2. Workflow GitHub Actions

```yaml
name: CampusShelf N26 CI

on:
  push:
    branches: [ci/n26]
  workflow_dispatch:

permissions:
  contents: read

jobs:
  api-tests:
    name: API Tests (Node 24)
    runs-on: ubuntu-latest
    timeout-minutes: 5
    defaults:
      run:
        working-directory: submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js 24
        uses: actions/setup-node@v4
        with:
          node-version: "24"
          cache: npm
          cache-dependency-path: submissions/trao_doi_tai_lieu_hoc_tap_173820_n26/src/package-lock.json

      - name: Install dependencies
        run: npm ci --no-audit --no-fund

      - name: Run API tests (35 cases)
        run: timeout 60 node --test --test-force-exit test/api.test.js
```

