import { useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, UserCircle } from "lucide-react";
import Logo from "./Logo";
import Avatar from "../ui/Avatar";
import Dropdown, { DropdownItem } from "../ui/Dropdown";
import NotificationBell from "./NotificationBell";
import ThemeToggle from "./ThemeToggle";

export default function Header({ title, user, basePath, onLogoutClick }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-ink-100 bg-surface/95 px-4 backdrop-blur sm:px-6 lg:pl-6">
      <div className="min-w-0 lg:hidden">
        <Logo size="sm" />
      </div>
      <h1 className="hidden truncate font-display text-lg font-semibold text-ink-900 lg:block">{title}</h1>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <NotificationBell basePath={basePath} />
        <Dropdown
          trigger={
            <button className="flex items-center gap-2 rounded-xl py-1.5 pl-1.5 pr-2.5 hover:bg-ink-100">
              <Avatar name={user?.name} size="sm" />
              <ChevronDown className="hidden size-4 text-ink-400 sm:block" />
            </button>
          }
        >
          <div className="border-b border-ink-100 px-3.5 py-2.5">
            <p className="truncate text-sm font-semibold text-ink-900">{user?.name}</p>
            <p className="truncate text-xs text-ink-500">{user?.email}</p>
          </div>
          <DropdownItem icon={UserCircle} onClick={() => navigate(`${basePath}/profile`)}>
            My Profile
          </DropdownItem>
          <div className="border-y border-ink-100">
            <ThemeToggle />
          </div>
          <DropdownItem icon={LogOut} danger onClick={onLogoutClick}>
            Logout
          </DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}
