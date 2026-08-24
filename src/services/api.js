import axios from "axios";

// Real backend base URL — wire up VITE_API_BASE_URL once the API exists.
// Until then, USE_MOCK keeps every service function on the in-memory/mock
// data path so the whole app runs standalone against src/data.
export const USE_MOCK = true;

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ssp_lms_v1_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("ssp_lms_v1_token");
      window.dispatchEvent(new CustomEvent("auth:session-expired"));
    }
    return Promise.reject(error);
  }
);

// Simulated network latency + failure for mock service calls, so loading
// states are exercised the same way they will be against a real API.
export function mockRequest(fn, { delay = 500, failRate = 0 } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (failRate > 0 && Math.random() < failRate) {
        reject(new Error("Network error — please try again."));
        return;
      }
      try {
        resolve(fn());
      } catch (err) {
        reject(err);
      }
    }, delay);
  });
}
