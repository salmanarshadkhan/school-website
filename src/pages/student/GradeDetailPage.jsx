import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MessageSquareQuote } from "lucide-react";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import ErrorState from "../../components/ui/ErrorState";
import EmptyState from "../../components/ui/EmptyState";
import { TableSkeleton, SkeletonLine } from "../../components/ui/LoadingSkeleton";
import ProgressBar from "../../components/ui/ProgressBar";
import { useAsync } from "../../hooks/useAsync";
import { gradeService } from "../../services/gradeService";
import { assignmentService } from "../../services/assignmentService";
import { formatDateTime, percentage } from "../../utils/format";

const gradeVariant = { "A+": "success", A: "success", B: "info", C: "warning", D: "orange", F: "danger" };

export default function GradeDetailPage() {
  const { subjectId } = useParams();

  const { data, loading, error, reload } = useAsync(async () => {
    const [subjectGrade, assignments] = await Promise.all([
      gradeService.getSubjectGrade(subjectId),
      assignmentService.list({ subjectId }),
    ]);
    const feedback = assignments
      .filter((a) => a.submission?.grade)
      .sort((a, b) => new Date(b.submission.grade.gradedDate) - new Date(a.submission.grade.gradedDate));
    return { subjectGrade, feedback };
  }, [subjectId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <SkeletonLine className="h-4 w-32" />
        <TableSkeleton rows={4} cols={3} />
      </div>
    );
  }

  if (error) {
    return <ErrorState onRetry={reload} description="We couldn't load this subject's grade details." />;
  }

  const { subjectGrade, feedback } = data;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link to="/student/grades" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-800">
        <ArrowLeft className="size-4" /> Back to Grades
      </Link>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant={subjectGrade.subject?.color}>{subjectGrade.subject?.code}</Badge>
            <h1 className="mt-2 font-display text-xl font-bold text-ink-900">{subjectGrade.subject?.name}</h1>
          </div>
          <div className="text-right">
            <p className="font-display text-3xl font-bold text-ink-900">{subjectGrade.percentage}%</p>
            <Badge variant={gradeVariant[subjectGrade.grade]}>{subjectGrade.grade} · {subjectGrade.remark}</Badge>
          </div>
        </div>
        <ProgressBar className="mt-4" value={subjectGrade.percentage} color="primary" size="sm" />
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Marks Breakdown</CardTitle>
        </CardHeader>
        <div className="space-y-3">
          {subjectGrade.components.map((c) => {
            const pct = percentage(c.obtained, c.total);
            return (
              <div key={c.name}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-ink-800">{c.name}</span>
                  <span className="text-ink-500">
                    {c.obtained}/{c.total} ({pct}%)
                  </span>
                </div>
                <ProgressBar value={pct} size="sm" />
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Teacher Feedback History</CardTitle>
        </CardHeader>
        {feedback.length === 0 ? (
          <EmptyState icon={MessageSquareQuote} title="No feedback yet" description="Graded assignment feedback for this subject will appear here." />
        ) : (
          <div className="space-y-4">
            {feedback.map((a) => (
              <div key={a.id} className="border-b border-ink-50 pb-4 last:border-0 last:pb-0">
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink-900">{a.title}</p>
                  <span className="text-sm font-medium text-primary-700">
                    {a.submission.grade.marksObtained}/{a.submission.grade.maxMarks}
                  </span>
                </div>
                <p className="text-sm italic text-ink-600">"{a.submission.grade.feedback}"</p>
                <p className="mt-1 text-xs text-ink-400">
                  {a.submission.grade.teacherName} · {formatDateTime(a.submission.grade.gradedDate)}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
