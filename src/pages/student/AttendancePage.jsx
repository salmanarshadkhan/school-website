import { CalendarCheck2 } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import StatCard from "../../components/dashboard/StatCard";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import ProgressBar from "../../components/ui/ProgressBar";
import ErrorState from "../../components/ui/ErrorState";
import { StatCardsSkeleton, TableSkeleton } from "../../components/ui/LoadingSkeleton";
import AttendanceCalendar from "../../components/attendance/AttendanceCalendar";
import { useAsync } from "../../hooks/useAsync";
import { attendanceService } from "../../services/attendanceService";

export default function AttendancePage() {
  const { data, loading, error, reload } = useAsync(async () => {
    const [overview, calendar] = await Promise.all([attendanceService.overview(), attendanceService.calendar()]);
    return { overview, calendar };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Attendance" description="Your attendance record for the current academic session." />
        <StatCardsSkeleton count={1} />
        <TableSkeleton rows={5} cols={4} />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <PageHeader title="Attendance" />
        <ErrorState onRetry={reload} description="We couldn't load your attendance record." />
      </div>
    );
  }

  const { overview, calendar } = data;

  const columns = [
    { key: "subject", header: "Subject", render: (r) => r.subject?.name },
    { key: "present", header: "Present", className: "text-right" },
    { key: "absent", header: "Absent", className: "text-right" },
    {
      key: "percentage",
      header: "Percentage",
      className: "text-right",
      render: (r) => (
        <div className="flex items-center justify-end gap-2">
          <span className="w-10 text-right">{r.percentage}%</span>
          <div className="hidden w-16 sm:block">
            <ProgressBar value={r.percentage} size="sm" color={r.percentage >= 90 ? "success" : r.percentage >= 75 ? "primary" : "danger"} />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Attendance" description="Your attendance record for the current academic session." />

      <div className="mb-6 max-w-xs">
        <StatCard label="Overall Attendance" value={`${overview.overallPercentage}%`} icon={CalendarCheck2} tone="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Attendance</CardTitle>
            </CardHeader>
            <Table columns={columns} data={overview.subjects} keyField="subjectId" />
          </Card>
        </div>
        <div className="min-w-0 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>August 2026</CardTitle>
            </CardHeader>
            <AttendanceCalendar log={calendar} monthDate={new Date(2026, 7, 1)} />
          </Card>
        </div>
      </div>
    </div>
  );
}
