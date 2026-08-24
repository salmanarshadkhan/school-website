import { Link } from "react-router-dom";
import { CalendarDays, User, Flag } from "lucide-react";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../../utils/format";
import { cn } from "../../utils/cn";

const priorityDot = {
  high: "text-danger-600",
  medium: "text-warning-600",
  low: "text-ink-400",
};

export default function AssignmentCard({ assignment, compact = false }) {
  const { id, title, subject, teacher, dueDate, maxMarks, status, priority } = assignment;

  const actionLabel =
    status === "graded" ? "View Feedback" : status === "pending" || status === "overdue" ? "Submit Assignment" : "View Submission";

  return (
    <Card hoverable className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Badge variant={subject?.color || "primary"} className="mb-2">
            {subject?.name}
          </Badge>
          <h3 className="truncate font-display text-[15px] font-semibold text-ink-900">{title}</h3>
          {!compact && (
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-500">
              <User className="size-3.5" /> {teacher?.name}
            </p>
          )}
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-500">
        <span className="flex items-center gap-1.5">
          <CalendarDays className="size-3.5" />
          Due: {formatDate(dueDate)}
        </span>
        <span>Max Marks: {maxMarks}</span>
        {priority && (
          <span className={cn("flex items-center gap-1 font-medium capitalize", priorityDot[priority])}>
            <Flag className="size-3.5" />
            {priority} priority
          </span>
        )}
      </div>

      <Button
        as={Link}
        to={`/student/assignments/${id}`}
        size="sm"
        variant={status === "pending" || status === "overdue" ? "primary" : "secondary"}
        className="mt-1 w-full sm:w-fit"
      >
        {actionLabel}
      </Button>
    </Card>
  );
}
