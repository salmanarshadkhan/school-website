import { ClipboardList, CheckCircle2, MessageSquare, CalendarClock, Megaphone, Clock } from "lucide-react";
import { cn } from "../../utils/cn";

const config = {
  assignment_new: { icon: ClipboardList, cls: "bg-info-50 text-info-600" },
  assignment_graded: { icon: CheckCircle2, cls: "bg-success-50 text-success-600" },
  feedback: { icon: MessageSquare, cls: "bg-accent-50 text-accent-700" },
  exam_schedule: { icon: CalendarClock, cls: "bg-orange-50 text-orange-600" },
  announcement: { icon: Megaphone, cls: "bg-primary-50 text-primary-700" },
  deadline: { icon: Clock, cls: "bg-warning-50 text-warning-600" },
};

export default function NotificationIcon({ type, size = "sm" }) {
  const { icon: Icon, cls } = config[type] || config.announcement;
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        size === "sm" ? "size-9" : "size-11",
        cls
      )}
    >
      <Icon className={size === "sm" ? "size-4" : "size-5"} />
    </div>
  );
}
