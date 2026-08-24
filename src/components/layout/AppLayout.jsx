import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import BottomNav from "./BottomNav";
import Header from "./Header";
import ConfirmDialog from "../ui/ConfirmDialog";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { navForRole } from "../../routes/navConfig";

export default function AppLayout({ role }) {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navItems = navForRole(role);
  const basePath = `/${role}`;
  const activeItem = [...navItems].sort((a, b) => b.to.length - a.to.length).find((i) => location.pathname.startsWith(i.to));

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
      toast.success("You've been logged out securely.");
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
      setConfirmLogout(false);
    }
  }

  return (
    <div className="min-h-screen bg-ink-50">
      <Sidebar navItems={navItems} user={user} onLogoutClick={() => setConfirmLogout(true)} />

      <div className="lg:pl-64">
        <Header
          title={activeItem?.label || "Dashboard"}
          user={user}
          basePath={basePath}
          onLogoutClick={() => setConfirmLogout(true)}
        />
        <main className="mx-auto max-w-6xl px-4 pb-24 pt-5 sm:px-6 sm:pt-6 lg:pb-10">
          {/* Keyed on pathname so each route change replays the entry animation. */}
          <div key={location.pathname} className="animate-page-in">
            <Outlet />
          </div>
        </main>
      </div>

      <BottomNav navItems={navItems} user={user} onLogoutClick={() => setConfirmLogout(true)} />

      <ConfirmDialog
        open={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        onConfirm={handleLogout}
        loading={loggingOut}
        variant="danger"
        title="Log out of Salman International School LMS?"
        description="You'll need to sign in again to access your dashboard, assignments, and grades."
        confirmLabel="Log Out"
      />
    </div>
  );
}
