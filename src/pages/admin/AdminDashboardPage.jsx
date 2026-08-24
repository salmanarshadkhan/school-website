import { Users, School, GraduationCap, CalendarCheck2 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { adminService } from "../../services/adminService";
import StatCard from "../../components/dashboard/StatCard";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import ErrorState from "../../components/ui/ErrorState";
import { DashboardSkeleton } from "../../components/ui/LoadingSkeleton";

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useAsync(async () => {
    const [summary, distribution] = await Promise.all([adminService.dashboardSummary(), adminService.classDistribution()]);
    return { summary, distribution };
  }, []);

  if (loading) return <DashboardSkeleton />;
  if (error) return <ErrorState onRetry={reload} description="We couldn't load school analytics." />;

  const { summary, distribution } = data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">Welcome, {user.name}</h1>
        <p className="mt-1 text-sm text-ink-500">School-wide overview · Academic Session {summary.activeSession}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Students" value={summary.totalStudents} icon={Users} tone="primary" />
        <StatCard label="Total Teachers" value={summary.totalTeachers} icon={School} tone="info" />
        <StatCard label="Avg. Attendance" value={`${summary.avgAttendance}%`} icon={CalendarCheck2} tone="success" />
        <StatCard label="Avg. Grade" value={`${summary.avgGrade}%`} icon={GraduationCap} tone="accent" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Students per Class</CardTitle>
        </CardHeader>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={distribution} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-ink-100)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "var(--color-ink-500)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "var(--color-ink-500)" }} axisLine={false} tickLine={false} width={30} />
              <Tooltip cursor={{ fill: "var(--color-primary-50)" }} />
              <Bar dataKey="students" fill="var(--color-primary-600)" radius={[6, 6, 0, 0]} maxBarSize={48} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
