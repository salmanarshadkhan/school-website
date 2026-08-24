import { TrendingUp, Award, BookMarked, ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import StatCard from "../../components/dashboard/StatCard";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import ErrorState from "../../components/ui/ErrorState";
import { StatCardsSkeleton, TableSkeleton } from "../../components/ui/LoadingSkeleton";
import SubjectPerformanceChart from "../../components/dashboard/SubjectPerformanceChart";
import { useAsync } from "../../hooks/useAsync";
import { gradeService } from "../../services/gradeService";

const gradeVariant = { "A+": "success", A: "success", B: "info", C: "warning", D: "orange", F: "danger" };

export default function GradesPage() {
  const navigate = useNavigate();
  const { data: performance, loading, error, reload } = useAsync(() => gradeService.overallPerformance(), []);

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Grades" description="Your academic performance across all subjects." />
        <StatCardsSkeleton count={4} />
        <TableSkeleton rows={5} cols={5} />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <PageHeader title="Grades" />
        <ErrorState onRetry={reload} description="We couldn't load your grades. Please try again." />
      </div>
    );
  }

  const columns = [
    { key: "subject", header: "Subject", render: (r) => r.subject?.name },
    { key: "totalMarks", header: "Total Marks", className: "text-right", render: (r) => r.totalMarks },
    { key: "obtainedMarks", header: "Obtained", className: "text-right", render: (r) => r.obtainedMarks },
    { key: "percentage", header: "Percentage", className: "text-right", render: (r) => `${r.percentage}%` },
    {
      key: "grade",
      header: "Grade",
      render: (r) => <Badge variant={gradeVariant[r.grade] || "neutral"}>{r.grade}</Badge>,
    },
  ];

  return (
    <div>
      <PageHeader title="Grades" description="Your academic performance across all subjects." />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Overall Percentage" value={`${performance.overallPercentage}%`} icon={TrendingUp} tone="primary" />
        <StatCard label="Overall Grade" value={performance.overallGrade} icon={Award} tone="success" />
        <StatCard label="Total Subjects" value={performance.totalSubjects} icon={BookMarked} tone="info" />
        <StatCard
          label="Highest / Lowest"
          value={`${performance.highest.grade} / ${performance.lowest.grade}`}
          icon={performance.highest.percentage >= 90 ? ArrowUpCircle : ArrowDownCircle}
          tone="accent"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Grades</CardTitle>
            </CardHeader>
            <Table
              columns={columns}
              data={performance.subjects}
              keyField="subjectId"
              onRowClick={(row) => navigate(`/student/grades/${row.subjectId}`)}
            />
          </Card>
        </div>
        <SubjectPerformanceChart subjects={performance.subjects} />
      </div>
    </div>
  );
}
