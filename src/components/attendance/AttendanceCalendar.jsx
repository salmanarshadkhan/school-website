import { useMemo } from "react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format,
  isWeekend,
  isAfter,
} from "date-fns";
import { cn } from "../../utils/cn";

const STATUS_STYLES = {
  present: "bg-success-500 text-white",
  absent: "bg-danger-500 text-white",
  late: "bg-warning-500 text-white",
  holiday: "bg-info-500 text-white",
};

const LEGEND = [
  { key: "present", label: "Present", cls: "bg-success-500" },
  { key: "absent", label: "Absent", cls: "bg-danger-500" },
  { key: "late", label: "Late", cls: "bg-warning-500" },
  { key: "holiday", label: "Holiday", cls: "bg-info-500" },
];

export default function AttendanceCalendar({ log, monthDate }) {
  const logMap = useMemo(() => Object.fromEntries(log.map((l) => [l.date, l])), [log]);

  const days = useMemo(() => {
    const start = startOfMonth(monthDate);
    const end = endOfMonth(monthDate);
    return eachDayOfInterval({ start, end });
  }, [monthDate]);

  const leadingBlanks = getDay(startOfMonth(monthDate));

  return (
    <div>
      <div className="mb-3 grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold uppercase tracking-wide text-ink-400">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: leadingBlanks }).map((_, i) => (
          <div key={`blank-${i}`} />
        ))}
        {days.map((day) => {
          const key = format(day, "yyyy-MM-dd");
          const entry = logMap[key];
          const weekend = isWeekend(day);
          const future = isAfter(day, new Date());

          return (
            <div
              key={key}
              className={cn(
                "flex aspect-square flex-col items-center justify-center rounded-lg text-xs font-medium",
                entry ? STATUS_STYLES[entry.status] : weekend || future ? "bg-transparent text-ink-300" : "bg-ink-50 text-ink-500"
              )}
              title={entry?.note || entry?.status || (weekend ? "Weekend" : "")}
            >
              {format(day, "d")}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
        {LEGEND.map((l) => (
          <span key={l.key} className="flex items-center gap-1.5 text-xs text-ink-500">
            <span className={cn("size-2.5 rounded-full", l.cls)} />
            {l.label}
          </span>
        ))}
      </div>
    </div>
  );
}
