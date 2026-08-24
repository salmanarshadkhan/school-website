import { Link } from "react-router-dom";
import { School, Users, ClipboardList, GraduationCap, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { teacherService } from "../../services/teacherService";
import StatCard from "../../components/dashboard/StatCard";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { DashboardSkeleton } from "../../components/ui/LoadingSkeleton";
import { PartyPopper } from "lucide-react";

export default function TeacherDashboardPage() {
  const { user } = useAuth();

  const { data, loading, error, reload } = useAsync(async () => {
    const [summary, classesList, queue] = await Promise.all([
      teacherService.dashboardSummary(user.teacherId),
      teacherService.myClasses(user.teacherId),
      teacherService.pendingGradingQueue(user.teacherId),
    ]);
    return { summary, classesList, queue };
  }, [user.teacherId]);

  if (loading) return <DashboardSkeleton />;
  if (error) return <ErrorState onRetry={reload} description="We couldn't load your dashboard." />;

  const { summary, classesList, queue } = data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">Welcome back, {user.name.split(" ")[1] || user.name}</h1>
        <p className="mt-1 text-sm text-ink-500">{user.designation} · Salman International School</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="My Classes" value={summary.classCount} icon={School} tone="primary" />
        <StatCard label="Total Students" value={summary.studentCount} icon={Users} tone="info" />
        <StatCard label="Assignments Created" value={summary.assignmentCount} icon={ClipboardList} tone="accent" />
        <StatCard label="Pending Grading" value={summary.pendingGrading} icon={GraduationCap} tone="warning" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Submissions Awaiting Grading</CardTitle>
              <Link to="/teacher/grading" className="text-sm font-medium text-primary-700 hover:underline">
                View all
              </Link>
            </CardHeader>
            {queue.length === 0 ? (
              <EmptyState icon={PartyPopper} title="All caught up!" description="No submissions are waiting for grading right now." />
            ) : (
              <ul className="space-y-3">
                {queue.map((item, i) => (
                  <li key={i} className="flex flex-col gap-3 rounded-xl border border-ink-100 p-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink-900">{item.student.name}</p>
                      <p className="truncate text-xs text-ink-500">{item.assignment.title}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <Badge variant={item.subject?.color}>{item.subject?.name}</Badge>
                      <Button as={Link} to={`/teacher/assignments/${item.assignment.id}/submissions`} size="sm" variant="secondary" icon={ArrowRight} iconPosition="right">
                        Grade
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>My Classes</CardTitle>
          </CardHeader>
          <ul className="space-y-3">
            {classesList.map((c) => (
              <li key={c.id} className="flex items-center justify-between rounded-xl border border-ink-100 p-3.5">
                <div>
                  <p className="text-sm font-semibold text-ink-900">
                    {c.name} — {c.section}
                  </p>
                  <p className="text-xs text-ink-500">{c.studentCount} students</p>
                </div>
                <Link to="/teacher/classes" className="text-xs font-medium text-primary-700 hover:underline">
                  View
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
