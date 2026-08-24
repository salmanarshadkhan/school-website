import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";
import PageHeader from "../../components/layout/PageHeader";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import ErrorState from "../../components/ui/ErrorState";
import { StatCardsSkeleton } from "../../components/ui/LoadingSkeleton";
import StatCard from "../../components/dashboard/StatCard";
import { useAsync } from "../../hooks/useAsync";
import { gradeService } from "../../services/gradeService";
import { attendanceService } from "../../services/attendanceService";
import { Award, CalendarCheck2 } from "lucide-react";

const barColors = [
  "var(--color-primary-500)",
  "var(--color-info-500)",
  "var(--color-accent-500)",
  "var(--color-orange-500)",
  "var(--color-success-500)",
];

export default function AdminAnalyticsPage() {
  const { data, loading, error, reload } = useAsync(async () => {
    const [performance, attendance] = await Promise.all([gradeService.overallPerformance(), attendanceService.overview()]);
    return { performance, attendance };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="School Analytics" description="Aggregate performance and attendance across Grade 12 — Section A." />
        <StatCardsSkeleton count={2} />
      </div>
    );
  }
  if (error) {
    return (
      <div>
        <PageHeader title="School Analytics" />
        <ErrorState onRetry={reload} description="We couldn't load analytics." />
      </div>
    );
  }

  const { performance, attendance } = data;
  const gradeData = performance.subjects.map((s) => ({ name: s.subject?.name.slice(0, 4), value: s.percentage }));
  const attendanceData = attendance.subjects.map((s) => ({ name: s.subject?.name.slice(0, 4), value: s.percentage }));

  return (
    <div className="space-y-6">
      <PageHeader title="School Analytics" description="Aggregate performance and attendance across Grade 12 — Section A." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="School Average Grade" value={`${performance.overallPercentage}%`} icon={Award} tone="primary" />
        <StatCard label="School Average Attendance" value={`${attendance.overallPercentage}%`} icon={CalendarCheck2} tone="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Average Grade by Subject</CardTitle>
          </CardHeader>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-ink-100)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "var(--color-ink-500)" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "var(--color-ink-500)" }} axisLine={false} tickLine={false} width={32} />
                <Tooltip cursor={{ fill: "var(--color-primary-50)" }} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={40} isAnimationActive={false}>
                  {gradeData.map((_, i) => (
                    <Cell key={i} fill={barColors[i % barColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attendance by Subject</CardTitle>
          </CardHeader>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-ink-100)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "var(--color-ink-500)" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "var(--color-ink-500)" }} axisLine={false} tickLine={false} width={32} />
                <Tooltip cursor={{ fill: "var(--color-primary-50)" }} />
                <Bar dataKey="value" fill="var(--color-info-500)" radius={[6, 6, 0, 0]} maxBarSize={40} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
