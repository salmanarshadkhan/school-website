import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function SessionExpiredWatcher() {
  const { sessionExpired, dismissSessionExpired } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionExpired) {
      toast.warning("Your session has expired. Please log in again.", { title: "Session Expired" });
      dismissSessionExpired();
      navigate("/login", { replace: true });
    }
  }, [sessionExpired, dismissSessionExpired, navigate, toast]);

  return null;
}
