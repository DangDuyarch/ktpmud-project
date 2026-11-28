// Chạy: npm test   (Node >= 20, không cần cài thêm thư viện)
// Test khởi động server thật ở cổng riêng, dùng CSDL + thư mục ảnh tạm nên KHÔNG đụng dữ liệu thật.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const PORT = 3100 + Math.floor(Math.random() * 500);
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "campusshelf-test-"));
let server;

async function api(method, url, { body, token } = {}) {
  const res = await fetch(BASE + url, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch {}
  return { status: res.status, data };
}
const register = async (name, email) => {
  const r = await api("POST", "/api/auth/register", { body: { name, email, password: "matkhau123" } });
  assert.equal(r.status, 201);
  return r.data.token;
};

before(async () => {
  server = spawn(process.execPath, [path.join(__dirname, "..", "server.js")], {
    env: {
      ...process.env, PORT: String(PORT),
      DB_PATH: path.join(tmp, "test.db"), UPLOAD_DIR: path.join(tmp, "uploads"),
      EMAIL_VERIFICATION: "off", GEMINI_API_KEY: "", ADMIN_EMAIL: "admin.test@example.com", ADMIN_PASSWORD: "admin12345",
    },
    stdio: "ignore",
  });
  for (let i = 0; i < 50; i++) {   // chờ server sẵn sàng (tối đa ~10 giây)
    try { if ((await fetch(BASE + "/api/health")).ok) return; } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error("Server không khởi động được");
});
after(async () => {
  if (server) { server.kill(); await new Promise(r => server.once("exit", r)); }   // chờ server tắt hẳn để Windows nhả file CSDL
  try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
});

test("health check", async () => {
  const r = await api("GET", "/api/health");
  assert.equal(r.status, 200);
  assert.equal(r.data.ok, true);
});

test("đăng ký, đăng nhập, từ chối sai mật khẩu và email trùng", async () => {
  await register("Nguyễn Test", "login.test@example.com");
  const ok = await api("POST", "/api/auth/login", { body: { email: "login.test@example.com", password: "matkhau123" } });
  assert.equal(ok.status, 200);
  assert.ok(ok.data.token);
  const bad = await api("POST", "/api/auth/login", { body: { email: "login.test@example.com", password: "saimatkhau" } });
  assert.equal(bad.status, 401);
  const dup = await api("POST", "/api/auth/register", { body: { name: "Trùng", email: "login.test@example.com", password: "matkhau123" } });
  assert.equal(dup.status, 409);
});

test("API cần đăng nhập trả 401 khi không có token", async () => {
  assert.equal((await api("GET", "/api/me")).status, 401);
});

test("đăng tài liệu rồi tìm thấy; thiếu tên bị từ chối", async () => {
  const token = await register("Người Đăng", "owner1.test@example.com");
  const created = await api("POST", "/api/listings", { token, body: { title: "Giải tích 1 Test", course: "MI1111", mode: "Tặng" } });
  assert.equal(created.status, 201);
  const found = await api("GET", "/api/listings?q=" + encodeURIComponent("Giải tích 1 Test"));
  assert.ok(found.data.some(l => l.title === "Giải tích 1 Test"));
  const bad = await api("POST", "/api/listings", { token, body: { title: "" } });
  assert.equal(bad.status, 400);
});

test("luồng trao đổi: gửi yêu cầu → chấp nhận → hoàn tất; chặn gửi trùng và tự gửi cho mình", async () => {
  const owner = await register("Chủ Sách", "owner2.test@example.com");
  const buyer = await register("Người Nhận", "buyer2.test@example.com");
  const listing = (await api("POST", "/api/listings", { token: owner, body: { title: "Vật lý đại cương Test", mode: "Tặng" } })).data;

  assert.equal((await api("POST", "/api/exchanges", { token: owner, body: { listing_id: listing.id } })).status, 400);
  const ex = await api("POST", "/api/exchanges", { token: buyer, body: { listing_id: listing.id, message: "Cho mình xin nhé" } });
  assert.equal(ex.status, 201);
  assert.equal((await api("POST", "/api/exchanges", { token: buyer, body: { listing_id: listing.id } })).status, 409);

  assert.equal((await api("PATCH", `/api/exchanges/${ex.data.id}`, { token: buyer, body: { status: "Đã chấp nhận" } })).status, 403);   // người nhận không được tự chấp nhận
  assert.equal((await api("PATCH", `/api/exchanges/${ex.data.id}`, { token: owner, body: { status: "Đã chấp nhận" } })).status, 200);
  assert.equal((await api("PATCH", `/api/exchanges/${ex.data.id}`, { token: owner, body: { status: "Đã hoàn tất" } })).status, 200);
});

test("phân quyền: sinh viên không vào được /api/admin, admin thì vào được", async () => {
  const student = await register("Sinh Viên", "student3.test@example.com");
  assert.equal((await api("GET", "/api/admin/users", { token: student })).status, 403);
  const adminLogin = await api("POST", "/api/auth/login", { body: { email: "admin.test@example.com", password: "admin12345" } });
  assert.equal(adminLogin.status, 200);
  assert.equal((await api("GET", "/api/admin/users", { token: adminLogin.data.token })).status, 200);
});
