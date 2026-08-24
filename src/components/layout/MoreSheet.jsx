import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { LogOut, X } from "lucide-react";
import Avatar from "../ui/Avatar";
import ThemeToggle from "./ThemeToggle";

export default function MoreSheet({ open, onClose, items, user, onLogoutClick }) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end bg-overlay backdrop-blur-[2px] lg:hidden animate-fade-in" onClick={onClose}>
      <div
        className="w-full rounded-t-2xl bg-surface pb-[calc(env(safe-area-inset-bottom)+12px)] shadow-[var(--shadow-modal)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <Avatar name={user?.name} size="sm" />
            <div>
              <p className="text-sm font-semibold text-ink-900">{user?.name}</p>
              <p className="text-xs text-ink-500 capitalize">{user?.role}</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close menu" className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100">
            <X className="size-5" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2 p-4">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className="flex flex-col items-center gap-2 rounded-xl px-2 py-3.5 text-center text-xs font-medium text-ink-700 hover:bg-ink-50"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-primary-50 text-primary-700">
                <item.icon className="size-5" />
              </span>
              {item.label}
            </NavLink>
          ))}
        </div>
        <div className="border-t border-ink-100">
          <ThemeToggle />
        </div>
        <div className="border-t border-ink-100 px-4 py-3">
          <button
            onClick={() => {
              onClose();
              onLogoutClick();
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-danger-700 hover:bg-danger-50"
          >
            <LogOut className="size-[18px]" />
            Logout
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
