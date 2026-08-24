import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import StatusBadge from "../../components/assignments/StatusBadge";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { teacherService } from "../../services/teacherService";

export default function TeacherGradingPage() {
  const { user } = useAuth();
  const { data: queue, loading, error, reload } = useAsync(
    () => teacherService.pendingGradingQueue(user.teacherId),
    [user.teacherId]
  );

  return (
    <div>
      <PageHeader title="Grading Queue" description="Submissions waiting for your review across all assignments." />

      {loading && <ListSkeleton rows={5} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load the grading queue." />}
      {!loading && !error && queue.length === 0 && (
        <EmptyState icon={GraduationCap} title="Nothing to grade" description="You're all caught up! New submissions will appear here." />
      )}
      {!loading && !error && queue.length > 0 && (
        <Card>
          <ul className="divide-y divide-ink-50">
            {queue.map((item, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink-900">{item.student.name}</p>
                  <p className="truncate text-xs text-ink-500">{item.assignment.title}</p>
                </div>
                <Badge variant={item.subject?.color}>{item.subject?.name}</Badge>
                <StatusBadge status={item.status} />
                <Button as={Link} to={`/teacher/assignments/${item.assignment.id}/submissions`} size="sm">
                  Review
                </Button>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
