import { CalendarClock, MapPin, BookOpenCheck, FileQuestion } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Table from "../../components/ui/Table";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { ListSkeleton, TableSkeleton } from "../../components/ui/LoadingSkeleton";
import { useAsync } from "../../hooks/useAsync";
import { examService } from "../../services/examService";
import { formatDate } from "../../utils/format";

const gradeVariant = { "A+": "success", A: "success", B: "info", C: "warning", D: "orange", F: "danger" };

export default function ExamsPage() {
  const { data, loading, error, reload } = useAsync(async () => {
    const [upcoming, previous] = await Promise.all([examService.upcoming(), examService.previousResults()]);
    return { upcoming, previous };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Exams & Results" description="Upcoming examinations and your previous results." />
        <ListSkeleton rows={3} />
        <TableSkeleton rows={4} cols={4} />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <PageHeader title="Exams & Results" />
        <ErrorState onRetry={reload} description="We couldn't load exam information." />
      </div>
    );
  }

  const { upcoming, previous } = data;

  const resultColumns = [
    { key: "examName", header: "Exam" },
    { key: "subject", header: "Subject", render: (r) => r.subject?.name },
    { key: "totalMarks", header: "Total", className: "text-right" },
    { key: "obtainedMarks", header: "Obtained", className: "text-right" },
    { key: "percentage", header: "Percentage", className: "text-right", render: (r) => `${r.percentage}%` },
    { key: "grade", header: "Grade", render: (r) => <Badge variant={gradeVariant[r.grade]}>{r.grade}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Exams & Results" description="Upcoming examinations and your previous results." />

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Exams</CardTitle>
        </CardHeader>
        {upcoming.length === 0 ? (
          <EmptyState icon={FileQuestion} title="No upcoming exams" description="Your next exam schedule will appear here." />
        ) : (
          <div className="space-y-3">
            {upcoming.map((exam) => (
              <div key={exam.id} className="rounded-xl border border-ink-100 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Badge variant={exam.subject?.color} className="mb-1.5">
                      {exam.subject?.name}
                    </Badge>
                    <p className="font-display text-sm font-semibold text-ink-900">{exam.type}</p>
                  </div>
                  <div className="text-right text-xs text-ink-500">
                    <p className="flex items-center justify-end gap-1.5 font-medium text-ink-800">
                      <CalendarClock className="size-3.5" /> {formatDate(exam.date)}
                    </p>
                    <p className="mt-0.5">{exam.time}</p>
                  </div>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-500">
                  <MapPin className="size-3.5" /> {exam.room}
                </p>
                <p className="mt-2 flex items-start gap-1.5 text-sm text-ink-600">
                  <BookOpenCheck className="mt-0.5 size-3.5 shrink-0 text-ink-400" /> {exam.syllabus}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Previous Results</CardTitle>
        </CardHeader>
        {previous.length === 0 ? (
          <EmptyState icon={FileQuestion} title="No results yet" description="Your exam results will appear here once published." />
        ) : (
          <Table columns={resultColumns} data={previous} keyField="id" />
        )}
      </Card>
    </div>
  );
}
