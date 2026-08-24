import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Card, { CardHeader, CardTitle } from "../ui/Card";

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-ink-100 bg-surface px-3 py-2 text-xs shadow-[var(--shadow-modal)]">
      <p className="font-semibold text-ink-900">{payload[0].payload.fullName}</p>
      <p className="text-ink-600">{payload[0].value}% average</p>
    </div>
  );
}

export default function SubjectPerformanceChart({ subjects }) {
  const data = subjects.map((s) => ({ name: s.subject?.name.slice(0, 4), fullName: s.subject?.name, value: s.percentage }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Subject Performance</CardTitle>
      </CardHeader>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-ink-100)" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "var(--color-ink-500)" }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "var(--color-ink-500)" }} axisLine={false} tickLine={false} width={36} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--color-primary-50)" }} />
            <Bar dataKey="value" fill="var(--color-primary-600)" radius={[6, 6, 0, 0]} maxBarSize={40} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
