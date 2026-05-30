/**
 * Axios HTTP client for Nabd Admin API.
 *
 * يستخدم REACT_APP_BACKEND_URL من ملف .env كـ base URL.
 * كل طلب backend يجب أن يبدأ بـ /api/ ليُوجَّه عبر الـ ingress بشكل صحيح.
 *
 * عند إرسالك للـ APIs الحقيقية لاحقاً، سأملأ src/api/endpoints.js
 * بالـ functions اللي تستخدم هذا الـ client.
 */
import axios from "axios";

const BASE = process.env.REACT_APP_BACKEND_URL || "";

const client = axios.create({
  baseURL: `${BASE}/api`,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});

// ── Token interceptor ──────────────────────────────────────
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("nabd_admin_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Error interceptor ──────────────────────────────────────
client.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401) {
      // TODO: redirect to login when auth is wired
      localStorage.removeItem("nabd_admin_token");
    }
    return Promise.reject(err);
  }
);

export default client;
