import { useState } from "react";
import { Clock, MapPin } from "lucide-react";
import Badge from "../ui/Badge";
import { cn } from "../../utils/cn";

export default function TimetableDayView({ days, entries }) {
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0
  const [activeDay, setActiveDay] = useState(days[Math.min(todayIdx, days.length - 1)] || days[0]);

  const dayEntries = entries.filter((e) => e.day === activeDay);

  return (
    <div className="sm:hidden">
      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
        {days.map((d) => (
          <button
            key={d}
            onClick={() => setActiveDay(d)}
            className={cn(
              "shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200",
              activeDay === d ? "bg-primary-700 text-white" : "bg-surface text-ink-600 border border-ink-200"
            )}
          >
            {d.slice(0, 3)}
          </button>
        ))}
      </div>

      <div key={activeDay} className="animate-panel-in space-y-2.5">
        {dayEntries.map((entry) => (
          <div key={entry.time} className="flex items-center gap-3 rounded-xl border border-ink-100 bg-surface p-3.5">
            <div className="flex w-16 shrink-0 flex-col items-center justify-center text-xs font-semibold text-ink-500">
              <Clock className="mb-1 size-3.5" />
              {entry.time}
            </div>
            <div className="h-10 w-px bg-ink-100" />
            {entry.subjectId ? (
              <div className="min-w-0 flex-1">
                <Badge variant={entry.subject?.color} className="mb-1">
                  {entry.subject?.name}
                </Badge>
                <p className="flex items-center gap-1 text-xs text-ink-500">
                  <MapPin className="size-3" /> {entry.room}
                </p>
              </div>
            ) : (
              <p className="text-sm font-medium text-ink-400">{entry.label}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
