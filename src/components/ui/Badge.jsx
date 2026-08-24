import { cn } from "../../utils/cn";

const variants = {
  neutral: "bg-ink-100 text-ink-700",
  primary: "bg-primary-50 text-primary-700",
  accent: "bg-accent-50 text-accent-700",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  danger: "bg-danger-50 text-danger-700",
  info: "bg-info-50 text-info-700",
  orange: "bg-orange-50 text-orange-700",
};

const dotColors = {
  neutral: "bg-ink-400",
  primary: "bg-primary-500",
  accent: "bg-accent-500",
  success: "bg-success-500",
  warning: "bg-warning-500",
  danger: "bg-danger-500",
  info: "bg-info-500",
  orange: "bg-orange-500",
};

export default function Badge({ children, variant = "neutral", icon: Icon, dot = false, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        variants[variant],
        className
      )}
    >
      {dot && <span className={cn("size-1.5 rounded-full", dotColors[variant])} aria-hidden="true" />}
      {Icon && <Icon className="size-3.5" aria-hidden="true" />}
      {children}
    </span>
  );
}
