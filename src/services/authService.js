import { mockRequest } from "./api";
import { findUserByEmail, findUserByStudentId } from "../data/users";

const TOKEN_KEY = "ssp_lms_v1_token";
const USER_KEY = "ssp_lms_v1_user";

function sanitize(user) {
  const { password: _password, ...safe } = user;
  return safe;
}

export const authService = {
  async login({ identifier, password, remember }) {
    return mockRequest(() => {
      const user = findUserByEmail(identifier) || findUserByStudentId(identifier);
      if (!user || user.password !== password) {
        const err = new Error("Invalid email/student ID or password.");
        err.code = "INVALID_CREDENTIALS";
        throw err;
      }
      const token = `mock-jwt-${user.id}-${Date.now()}`;
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem(TOKEN_KEY, token);
      storage.setItem(USER_KEY, JSON.stringify(sanitize(user)));
      return { user: sanitize(user), token };
    }, { delay: 700 });
  },

  async logout() {
    return mockRequest(() => {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(USER_KEY);
      return true;
    }, { delay: 200 });
  },

  getStoredSession() {
    const token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
    const rawUser = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
    if (!token || !rawUser) return null;
    try {
      return { token, user: JSON.parse(rawUser) };
    } catch {
      return null;
    }
  },

  async requestPasswordReset(identifier) {
    return mockRequest(() => {
      const user = findUserByEmail(identifier) || findUserByStudentId(identifier);
      if (!user) {
        const err = new Error("No account found with that email or student ID.");
        throw err;
      }
      return { sent: true };
    }, { delay: 800 });
  },

  async updateStoredUser(patch) {
    return mockRequest(() => {
      const session = authService.getStoredSession();
      if (!session) throw new Error("No active session.");
      const updated = { ...session.user, ...patch };
      const storage = localStorage.getItem(USER_KEY) ? localStorage : sessionStorage;
      storage.setItem(USER_KEY, JSON.stringify(updated));
      return updated;
    }, { delay: 400 });
  },
};
