import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RootRedirect() {
  const { user, initializing } = useAuth();
  if (initializing) return null;
  if (user) return <Navigate to={`/${user.role}/dashboard`} replace />;
  return <Navigate to="/login" replace />;
}
