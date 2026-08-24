import { FileText } from "lucide-react";
import Card, { CardHeader, CardTitle } from "../ui/Card";
import StatusBadge from "./StatusBadge";
import { formatDateTime, formatFileSize } from "../../utils/format";

export default function SubmissionReceipt({ assignment }) {
  const { submission, status } = assignment;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Submission</CardTitle>
        <StatusBadge status={status} />
      </CardHeader>
      <div className="flex items-center gap-3 rounded-xl border border-ink-100 bg-ink-50/60 p-3.5">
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
      {submission.comment && (
        <p className="mt-3 rounded-xl bg-ink-50/60 p-3 text-sm text-ink-600">"{submission.comment}"</p>
      )}
      {status === "late" && (
        <p className="mt-3 text-xs font-medium text-orange-700">
          This was submitted after the deadline and is awaiting review by your teacher.
        </p>
      )}
      {status === "submitted" && (
        <p className="mt-3 text-xs text-ink-500">Your teacher hasn't graded this submission yet.</p>
      )}
    </Card>
  );
}
