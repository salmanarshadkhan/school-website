import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, User, CalendarDays, CalendarClock, Award, Paperclip } from "lucide-react";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import ErrorState from "../../components/ui/ErrorState";
import StatusBadge from "../../components/assignments/StatusBadge";
import AttachmentList from "../../components/assignments/AttachmentList";
import SubmissionForm from "../../components/assignments/SubmissionForm";
import SubmissionSuccess from "../../components/assignments/SubmissionSuccess";
import SubmissionReceipt from "../../components/assignments/SubmissionReceipt";
import GradedFeedbackCard from "../../components/assignments/GradedFeedbackCard";
import { SkeletonLine } from "../../components/ui/LoadingSkeleton";
import { useAsync } from "../../hooks/useAsync";
import { assignmentService } from "../../services/assignmentService";
import { formatDate } from "../../utils/format";

export default function AssignmentDetailPage() {
  const { id } = useParams();
  const [justSubmitted, setJustSubmitted] = useState(false);

  const { data: assignment, loading, error, reload, setData } = useAsync(() => assignmentService.get(id), [id]);

  if (loading) return <DetailSkeleton />;
  if (error) {
    return (
      <ErrorState
        title="Couldn't load this assignment"
        description="It may have been removed, or there was a network issue. Please try again."
        onRetry={reload}
      />
    );
  }

  const { title, subject, teacher, description, instructions, maxMarks, createdDate, dueDate, attachments, status } =
    assignment;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link to="/student/assignments" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-800">
        <ArrowLeft className="size-4" /> Back to Assignments
      </Link>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Badge variant={subject?.color || "primary"} className="mb-2.5">
              {subject?.name}
            </Badge>
            <h1 className="font-display text-xl font-bold text-ink-900 sm:text-2xl">{title}</h1>
          </div>
          <StatusBadge status={status} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-ink-50/60 p-4 sm:grid-cols-4">
          <InfoItem icon={User} label="Teacher" value={teacher?.name} />
          <InfoItem icon={CalendarDays} label="Created" value={formatDate(createdDate)} />
          <InfoItem icon={CalendarClock} label="Deadline" value={formatDate(dueDate)} />
          <InfoItem icon={Award} label="Max Marks" value={maxMarks} />
        </div>

        <Section title="Description">
          <p className="text-sm leading-relaxed text-ink-700">{description}</p>
        </Section>

        <Section title="Instructions">
          <p className="text-sm leading-relaxed text-ink-700">{instructions}</p>
        </Section>

        <Section title="Attached Resources" icon={Paperclip}>
          <AttachmentList attachments={attachments} />
        </Section>
      </Card>

      {justSubmitted && assignment.submission ? (
        <SubmissionSuccess submission={assignment.submission} />
      ) : status === "graded" ? (
        <GradedFeedbackCard assignment={assignment} />
      ) : status === "submitted" || status === "late" ? (
        <SubmissionReceipt assignment={assignment} />
      ) : (
        <SubmissionForm
          assignment={assignment}
          onSubmitted={(updated) => {
            setData(updated);
            setJustSubmitted(true);
          }}
        />
      )}
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-ink-400">
        <Icon className="size-3.5" /> {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-ink-900">{value}</p>
    </div>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <div className="mt-5 border-t border-ink-100 pt-5">
      <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
        {Icon && <Icon className="size-4 text-ink-400" />}
        {title}
      </h3>
      {children}
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <SkeletonLine className="h-4 w-32" />
      <Card>
        <SkeletonLine className="h-5 w-24" />
        <SkeletonLine className="mt-3 h-7 w-2/3" />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonLine key={i} className="h-12" />
          ))}
        </div>
        <SkeletonLine className="mt-5 h-20 w-full" />
      </Card>
    </div>
  );
}
