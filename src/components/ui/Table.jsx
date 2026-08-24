import { cn } from "../../utils/cn";

/**
 * Responsive table: renders a real <table> on sm+ screens, and stacked
 * cards on mobile so data never forces horizontal scrolling or tiny text.
 * columns: [{ key, header, render?(row), className?, cardHidden? }]
 */
export default function Table({ columns, data, keyField = "id", onRowClick, emptyMessage }) {
  if (!data || data.length === 0) {
    return <p className="py-8 text-center text-sm text-ink-500">{emptyMessage || "No data available."}</p>;
  }

  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto rounded-xl border border-ink-100 sm:block">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink-100 bg-ink-50/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn("px-4 py-3 font-semibold text-ink-600 whitespace-nowrap", col.className)}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={row[keyField]}
                onClick={() => onRowClick?.(row)}
                className={cn(
                  "border-b border-ink-50 last:border-0",
                  onRowClick && "cursor-pointer hover:bg-primary-50/40"
                )}
              >
                {columns.map((col) => (
                  <td key={col.key} className={cn("px-4 py-3.5 text-ink-800", col.className)}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="space-y-3 sm:hidden">
        {data.map((row) => (
          <div
            key={row[keyField]}
            onClick={() => onRowClick?.(row)}
            className={cn(
              "rounded-xl border border-ink-100 bg-surface p-4 shadow-[var(--shadow-card)]",
              onRowClick && "cursor-pointer active:bg-ink-50"
            )}
          >
            {columns
              .filter((c) => !c.cardHidden)
              .map((col) => (
                <div key={col.key} className="flex items-center justify-between gap-3 py-1 first:pt-0 last:pb-0">
                  <span className="shrink-0 text-xs font-medium text-ink-500">{col.header}</span>
                  <span className="min-w-0 break-words text-right text-sm font-medium text-ink-900">
                    {col.render ? col.render(row) : row[col.key]}
                  </span>
                </div>
              ))}
          </div>
        ))}
      </div>
    </>
  );
}
