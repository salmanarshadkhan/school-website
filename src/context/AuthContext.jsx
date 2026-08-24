import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {
    const session = authService.getStoredSession();
    if (session) setUser(session.user);
    setInitializing(false);

    const onExpired = () => {
      setUser(null);
      setSessionExpired(true);
    };
    window.addEventListener("auth:session-expired", onExpired);
    return () => window.removeEventListener("auth:session-expired", onExpired);
  }, []);

  const login = useCallback(async (identifier, password, remember) => {
    const { user: loggedInUser } = await authService.login({ identifier, password, remember });
    setUser(loggedInUser);
    setSessionExpired(false);
    return loggedInUser;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const updateUser = useCallback(async (patch) => {
    const updated = await authService.updateStoredUser(patch);
    setUser(updated);
    return updated;
  }, []);

  const dismissSessionExpired = useCallback(() => setSessionExpired(false), []);

  return (
    <AuthContext.Provider
      value={{ user, initializing, login, logout, updateUser, sessionExpired, dismissSessionExpired }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
