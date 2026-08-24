import { Clock, CheckCircle2, GraduationCap, AlertTriangle, Clock3 } from "lucide-react";
import Badge from "../ui/Badge";

const config = {
  pending: { variant: "warning", label: "Pending", icon: Clock },
  submitted: { variant: "info", label: "Submitted", icon: CheckCircle2 },
  graded: { variant: "success", label: "Graded", icon: GraduationCap },
  overdue: { variant: "danger", label: "Overdue", icon: AlertTriangle },
  late: { variant: "orange", label: "Late Submission", icon: Clock3 },
};

export default function StatusBadge({ status, className }) {
  const c = config[status] || config.pending;
  return (
    <Badge variant={c.variant} icon={c.icon} className={className}>
      {c.label}
    </Badge>
  );
}
