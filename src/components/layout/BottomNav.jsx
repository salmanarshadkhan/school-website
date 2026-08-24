import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { cn } from "../../utils/cn";
import MoreSheet from "./MoreSheet";

export default function BottomNav({ navItems, user, onLogoutClick }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const primary = navItems.filter((i) => i.mobilePrimary);
  const secondary = navItems.filter((i) => !i.mobilePrimary);
  const isMoreActive = secondary.some((i) => location.pathname.startsWith(i.to));

  return (
    <>
      <nav
        className="fixed inset-x-0 bottom-0 z-30 flex border-t border-ink-100 bg-surface/95 backdrop-blur pb-[env(safe-area-inset-bottom)] lg:hidden"
        aria-label="Primary"
      >
        {primary.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-0.5 py-2.5 text-[11px] font-medium",
                isActive ? "text-primary-700" : "text-ink-500"
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn("size-[22px] shrink-0", isActive && "stroke-[2.5]")} />
                <span className="w-full truncate text-center">{item.shortLabel || item.label}</span>
              </>
            )}
          </NavLink>
        ))}
        <button
          onClick={() => setMoreOpen(true)}
          className={cn(
            "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-0.5 py-2.5 text-[11px] font-medium",
            isMoreActive ? "text-primary-700" : "text-ink-500"
          )}
        >
          <Menu className="size-[22px] shrink-0" />
          <span className="w-full truncate text-center">More</span>
        </button>
      </nav>

      <MoreSheet
        open={moreOpen}
        onClose={() => setMoreOpen(false)}
        items={secondary}
        user={user}
        onLogoutClick={onLogoutClick}
      />
    </>
  );
}
