import { FileText, MessageSquareQuote } from "lucide-react";
import Card, { CardHeader, CardTitle } from "../ui/Card";
import Badge from "../ui/Badge";
import StatusBadge from "./StatusBadge";
import { formatDateTime, formatFileSize, percentage, gradeLetter, gradeRemark } from "../../utils/format";

export default function GradedFeedbackCard({ assignment }) {
  const { submission, status } = assignment;
  const { grade } = submission;
  const pct = percentage(grade.marksObtained, grade.maxMarks);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Submission &amp; Feedback</CardTitle>
        <StatusBadge status={status} />
      </CardHeader>

      <div className="mb-4 flex items-center gap-3 rounded-xl border border-ink-100 bg-ink-50/60 p-3.5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-info-50 text-info-600">
          <FileText className="size-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-ink-900">{submission.file?.name}</p>
          <p className="text-xs text-ink-500">
            {submission.file?.size ? formatFileSize(submission.file.size) : ""} · Submitted {formatDateTime(submission.submittedDate)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Marks Obtained" value={`${grade.marksObtained}/${grade.maxMarks}`} />
        <Stat label="Percentage" value={`${pct}%`} />
        <Stat label="Grade" value={gradeLetter(pct)} />
        <Stat label="Graded On" value={formatDateTime(grade.gradedDate).split(",")[0]} />
      </div>

      <div className="mt-5 rounded-xl bg-primary-50/60 p-4">
        <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
          <MessageSquareQuote className="size-4 text-primary-700" /> Teacher Feedback
        </p>
        <blockquote className="text-sm italic leading-relaxed text-ink-700">"{grade.feedback}"</blockquote>
        <p className="mt-3 text-xs font-medium text-ink-500">
          — {grade.teacherName} <Badge variant="success" className="ml-1">{gradeRemark(pct)}</Badge>
        </p>
      </div>
    </Card>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-ink-100 p-3 text-center">
      <p className="text-lg font-bold text-ink-900">{value}</p>
      <p className="mt-0.5 text-[11px] text-ink-500">{label}</p>
    </div>
  );
}
