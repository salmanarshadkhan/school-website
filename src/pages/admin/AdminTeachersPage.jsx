import { School } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import ErrorState from "../../components/ui/ErrorState";
import EmptyState from "../../components/ui/EmptyState";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import { useAsync } from "../../hooks/useAsync";
import { adminService } from "../../services/adminService";

export default function AdminTeachersPage() {
  const { data: teachers, loading, error, reload } = useAsync(() => adminService.listTeachers(), []);

  return (
    <div>
      <PageHeader title="Manage Teachers" description="Faculty members and their assigned subjects." />

      {loading && <ListSkeleton rows={5} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load teachers." />}
      {!loading && !error && teachers.length === 0 && (
        <EmptyState icon={School} title="No teachers found" description="Teacher records will appear here." />
      )}
      {!loading && !error && teachers.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map((t) => (
            <Card key={t.id} hoverable>
              <div className="flex items-center gap-3">
                <Avatar name={t.name} size="lg" />
                <div className="min-w-0">
                  <p className="truncate font-display text-[15px] font-semibold text-ink-900">{t.name}</p>
                  <p className="truncate text-xs text-ink-500">{t.email}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.subjectNames.map((name) => (
                  <Badge key={name} variant="primary">
                    {name}
                  </Badge>
                ))}
              </div>
              <p className="mt-3 text-xs text-ink-500">
                {t.classIds.length} {t.classIds.length === 1 ? "class" : "classes"} assigned
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
