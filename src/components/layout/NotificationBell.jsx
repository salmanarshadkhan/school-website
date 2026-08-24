import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, CheckCheck } from "lucide-react";
import Dropdown from "../ui/Dropdown";
import { notificationService } from "../../services/notificationService";
import { relativeTime } from "../../utils/format";
import NotificationIcon from "../notifications/NotificationIcon";
import { cn } from "../../utils/cn";

export default function NotificationBell({ basePath }) {
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const navigate = useNavigate();

  async function refresh() {
    const [list, count] = await Promise.all([notificationService.list(), notificationService.unreadCount()]);
    setItems(list.slice(0, 5));
    setUnread(count);
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleClick(n) {
    if (!n.read) await notificationService.markRead(n.id);
    refresh();
    navigate(`${basePath}/notifications`);
  }

  return (
    <Dropdown
      trigger={
        <button
          className="relative flex size-10 items-center justify-center rounded-xl text-ink-500 hover:bg-ink-100 hover:text-ink-800"
          aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-danger-solid text-[9px] font-bold text-white">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      }
      className="w-[340px] max-w-[90vw]"
    >
      <div className="flex items-center justify-between px-3.5 py-2">
        <p className="text-sm font-semibold text-ink-900">Notifications</p>
        {unread > 0 && (
          <button
            onClick={async (e) => {
              e.stopPropagation();
              await notificationService.markAllRead();
              refresh();
            }}
            className="flex items-center gap-1 text-xs font-medium text-primary-700 hover:underline"
          >
            <CheckCheck className="size-3.5" /> Mark all read
          </button>
        )}
      </div>
      <div className="max-h-80 overflow-y-auto">
        {items.length === 0 && <p className="px-3.5 py-6 text-center text-sm text-ink-500">You're all caught up.</p>}
        {items.map((n) => (
          <button
            key={n.id}
            onClick={() => handleClick(n)}
            className={cn(
              "flex w-full items-start gap-3 px-3.5 py-3 text-left hover:bg-ink-50",
              !n.read && "bg-primary-50/50"
            )}
          >
            <NotificationIcon type={n.type} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{n.title}</p>
              <p className="line-clamp-2 text-xs text-ink-500">{n.message}</p>
              <p className="mt-0.5 text-[11px] text-ink-400">{relativeTime(n.date)}</p>
            </div>
            {!n.read && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary-600" />}
          </button>
        ))}
      </div>
      <button
        onClick={() => navigate(`${basePath}/notifications`)}
        className="w-full border-t border-ink-100 px-3.5 py-2.5 text-center text-sm font-medium text-primary-700 hover:bg-ink-50"
      >
        View all notifications
      </button>
    </Dropdown>
  );
}
