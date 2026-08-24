import { cn } from "../../utils/cn";
import Card from "../ui/Card";

const tones = {
  primary: "bg-primary-50 text-primary-700",
  accent: "bg-accent-50 text-accent-700",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  info: "bg-info-50 text-info-700",
  danger: "bg-danger-50 text-danger-700",
};

export default function StatCard({ label, value, icon: Icon, tone = "primary", trend, trendLabel }) {
  return (
    <Card hoverable className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-ink-500">{label}</p>
          <p className="mt-2 font-display text-2xl font-bold text-ink-900 sm:text-3xl">{value}</p>
          {trend !== undefined && (
            <p className={cn("mt-1.5 text-xs font-medium", trend >= 0 ? "text-success-600" : "text-danger-600")}>
              {trend >= 0 ? "+" : ""}
              {trend}% {trendLabel}
            </p>
          )}
        </div>
        <div className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", tones[tone])}>
          <Icon className="size-5" />
        </div>
      </div>
    </Card>
  );
}
