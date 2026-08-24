import { CalendarRange } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import ErrorState from "../../components/ui/ErrorState";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import { useAsync } from "../../hooks/useAsync";
import { adminService } from "../../services/adminService";
import { formatDate } from "../../utils/format";

export default function AdminSettingsPage() {
  const { data: sessions, loading, error, reload } = useAsync(() => adminService.listSessions(), []);

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Sessions & Settings" description="Manage academic sessions for the school." />

      <Card>
        <CardHeader>
          <CardTitle>
            <span className="flex items-center gap-2">
              <CalendarRange className="size-4 text-primary-700" /> Academic Sessions
            </span>
          </CardTitle>
        </CardHeader>

        {loading && <ListSkeleton rows={2} />}
        {error && <ErrorState onRetry={reload} description="We couldn't load academic sessions." />}
        {!loading && !error && (
          <ul className="divide-y divide-ink-50">
            {sessions.map((s) => (
              <li key={s.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-semibold text-ink-900">{s.label}</p>
                  <p className="text-xs text-ink-500">
                    {formatDate(s.startDate)} – {formatDate(s.endDate)}
                  </p>
                </div>
                <Badge variant={s.status === "active" ? "success" : "neutral"}>{s.status}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
