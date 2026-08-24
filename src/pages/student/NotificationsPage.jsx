import { Link } from "react-router-dom";
import { Bell, CheckCheck } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import NotificationIcon from "../../components/notifications/NotificationIcon";
import { useAsync } from "../../hooks/useAsync";
import { notificationService } from "../../services/notificationService";
import { relativeTime } from "../../utils/format";
import { cn } from "../../utils/cn";

export default function NotificationsPage() {
  const { data: notifications, loading, error, reload, setData } = useAsync(() => notificationService.list(), []);

  async function handleClick(n) {
    if (!n.read) {
      await notificationService.markRead(n.id);
      setData((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
    }
  }

  async function handleMarkAll() {
    const updated = await notificationService.markAllRead();
    setData(updated);
  }

  const unreadCount = notifications?.filter((n) => !n.read).length || 0;

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Updates about your assignments, grades, and school announcements."
        actions={
          unreadCount > 0 && (
            <Button variant="secondary" size="sm" icon={CheckCheck} onClick={handleMarkAll}>
              Mark all as read
            </Button>
          )
        }
      />

      {loading && <ListSkeleton rows={5} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load your notifications." />}
      {!loading && !error && notifications.length === 0 && (
        <EmptyState icon={Bell} title="No notifications" description="You're all caught up! New updates will show up here." />
      )}
      {!loading && !error && notifications.length > 0 && (
        <div className="space-y-2">
          {notifications.map((n) => (
            <Link
              key={n.id}
              to={n.link || "#"}
              onClick={() => handleClick(n)}
              className={cn(
                "flex items-start gap-3 rounded-xl border border-ink-100 bg-surface p-4 hover:bg-ink-50",
                !n.read && "bg-primary-50/50"
              )}
            >
              <NotificationIcon type={n.type} size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink-900">{n.title}</p>
                <p className="mt-0.5 text-sm text-ink-600">{n.message}</p>
                <p className="mt-1 text-xs text-ink-400">{relativeTime(n.date)}</p>
              </div>
              {!n.read && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary-600" aria-label="Unread" />}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
