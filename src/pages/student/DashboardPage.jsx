import { CalendarCheck2, ClipboardList, GraduationCap, FileText, PartyPopper } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { studentService } from "../../services/studentService";
import { assignmentService } from "../../services/assignmentService";
import { gradeService } from "../../services/gradeService";
import { announcementService } from "../../services/announcementService";
import StatCard from "../../components/dashboard/StatCard";
import RecentGradesTable from "../../components/dashboard/RecentGradesTable";
import AnnouncementsPreview from "../../components/dashboard/AnnouncementsPreview";
import SubjectPerformanceChart from "../../components/dashboard/SubjectPerformanceChart";
import AssignmentCard from "../../components/assignments/AssignmentCard";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { DashboardSkeleton } from "../../components/ui/LoadingSkeleton";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export default function DashboardPage() {
  const { user } = useAuth();

  const { data, loading, error, reload } = useAsync(async () => {
    const [summary, upcoming, recentGrades, announcements, performance] = await Promise.all([
      studentService.dashboardSummary(),
      assignmentService.upcomingForDashboard(3),
      gradeService.recentGrades(3),
      announcementService.list(),
      gradeService.overallPerformance(),
    ]);
    return { summary, upcoming, recentGrades, announcements: announcements.slice(0, 3), performance };
  }, []);

  if (loading) return <DashboardSkeleton />;
  if (error) return <ErrorState onRetry={reload} description="We couldn't load your dashboard. Please try again." />;

  const { summary, upcoming, recentGrades, announcements, performance } = data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
          {greeting()}, {user?.name?.split(" ")[0]} <span aria-hidden="true">👋</span>
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          {summary.currentClass} · Here's what's happening with your studies today.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Attendance" value={`${summary.attendancePercent}%`} icon={CalendarCheck2} tone="success" />
        <StatCard label="Pending Assignments" value={summary.pendingAssignments} icon={ClipboardList} tone="warning" />
        <StatCard label="Average Grade" value={`${summary.averageGrade}%`} icon={GraduationCap} tone="primary" />
        <StatCard label="Upcoming Exams" value={summary.upcomingExamsCount} icon={FileText} tone="info" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="min-w-0 space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink-900">Upcoming Assignments</h2>
          </div>
          {upcoming.length === 0 ? (
            <EmptyState icon={PartyPopper} title="No Pending Assignments" description="You're all caught up! 🎉" />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {upcoming.map((a) => (
                <AssignmentCard key={a.id} assignment={a} compact />
              ))}
            </div>
          )}
        </div>
        <SubjectPerformanceChart subjects={performance.subjects} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentGradesTable grades={recentGrades} />
        <AnnouncementsPreview announcements={announcements} />
      </div>
    </div>
  );
}
