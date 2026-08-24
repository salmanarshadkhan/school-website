import { PartyPopper, FileCheck2 } from "lucide-react";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import { formatDateTime, formatFileSize } from "../../utils/format";

export default function SubmissionSuccess({ submission }) {
  return (
    <Card className="flex flex-col items-center text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-success-50 text-success-600">
        <PartyPopper className="size-8" />
      </div>
      <h3 className="font-display text-lg font-semibold text-ink-900">Assignment Submitted Successfully 🎉</h3>
      <p className="mt-1 text-sm text-ink-500">Your teacher will review and grade it soon.</p>

      <div className="mt-6 w-full max-w-sm space-y-3 rounded-xl border border-ink-100 bg-ink-50/60 p-4 text-left">
        <Row label="Submission ID" value={submission.id} />
        <Row label="Submitted On" value={formatDateTime(submission.submittedDate)} />
        <Row
          label="File"
          value={
            <span className="flex items-center gap-1.5">
              <FileCheck2 className="size-3.5 text-success-600" />
              {submission.file?.name} {submission.file?.size ? `(${formatFileSize(submission.file.size)})` : ""}
            </span>
          }
        />
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-ink-500">Status</span>
          <Badge variant={submission.isLate ? "orange" : "info"}>{submission.isLate ? "Late Submission" : "Submitted"}</Badge>
        </div>
      </div>
    </Card>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-medium text-ink-500">{label}</span>
      <span className="text-right text-sm font-medium text-ink-900">{value}</span>
    </div>
  );
}
