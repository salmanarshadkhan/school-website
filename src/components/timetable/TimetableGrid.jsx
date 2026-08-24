import Badge from "../ui/Badge";
import { cn } from "../../utils/cn";

export default function TimetableGrid({ timeSlots, days, entries }) {
  function entryFor(day, time) {
    return entries.find((e) => e.day === day && e.time === time);
  }

  return (
    <div className="hidden overflow-x-auto rounded-xl border border-ink-100 sm:block">
      <table className="w-full min-w-[720px] table-fixed border-collapse text-sm">
        <thead>
          <tr className="bg-ink-50/60">
            <th className="w-24 border-b border-ink-100 p-3 text-left text-xs font-semibold text-ink-500">Time</th>
            {days.map((d) => (
              <th key={d} className="border-b border-ink-100 p-3 text-left text-xs font-semibold text-ink-500">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map((time) => (
            <tr key={time} className="border-b border-ink-50 last:border-0">
              <td className="p-3 align-top text-xs font-medium text-ink-500">{time}</td>
              {days.map((day) => {
                const entry = entryFor(day, time);
                if (!entry) return <td key={day} className="p-2" />;
                if (!entry.subjectId) {
                  return (
                    <td key={day} className="p-2">
                      <div className="rounded-lg bg-ink-50 px-2.5 py-2 text-center text-xs font-medium text-ink-400">
                        {entry.label}
                      </div>
                    </td>
                  );
                }
                return (
                  <td key={day} className="p-2">
                    <div className={cn("rounded-lg px-2.5 py-2")}>
                      <Badge variant={entry.subject?.color} className="mb-1">
                        {entry.subject?.name}
                      </Badge>
                      <p className="truncate text-[11px] text-ink-400">{entry.room}</p>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
