import { cn } from "../../utils/cn";

export default function Card({ className, children, hoverable = false, as: Tag = "div", ...props }) {
  return (
    <Tag
      className={cn(
        "min-w-0 rounded-[var(--radius-card)] border border-ink-100 bg-surface p-5 shadow-[var(--shadow-card)]",
        hoverable && "transition-shadow hover:shadow-[var(--shadow-card-hover)]",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ className, children }) {
  return <div className={cn("mb-4 flex items-center justify-between gap-3", className)}>{children}</div>;
}

export function CardTitle({ className, children }) {
  return <h3 className={cn("font-display text-base font-semibold text-ink-900", className)}>{children}</h3>;
}
