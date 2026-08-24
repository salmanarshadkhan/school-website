import { cn } from "../../utils/cn";

export default function Logo({ className, showName = true, size = "md" }) {
  const markSize = size === "sm" ? "size-8" : "size-10";
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-hover to-brand-active text-white shadow-sm",
          markSize
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" className="size-[60%]">
          <path
            d="M12 2 3 6.5 12 11l9-4.5L12 2Z"
            fill="currentColor"
          />
          <path
            d="M5 9.5V15c0 1 3 3 7 3s7-2 7-3V9.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M21 8v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
      {showName && (
        <div className="min-w-0 leading-tight">
          <p className="truncate font-display text-sm font-bold text-ink-900 sm:text-base">Salman International</p>
          <p className="truncate text-[11px] font-medium tracking-wide text-accent-600 uppercase">School</p>
        </div>
      )}
    </div>
  );
}
