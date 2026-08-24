import { cn } from "../../utils/cn";

export function SkeletonLine({ className }) {
  return <div className={cn("animate-pulse rounded-md bg-ink-100", className)} />;
}

export function SkeletonCard({ className }) {
  return (
    <div className={cn("rounded-[var(--radius-card)] border border-ink-100 bg-surface p-5", className)}>
      <SkeletonLine className="h-3.5 w-20" />
      <SkeletonLine className="mt-3 h-7 w-16" />
      <SkeletonLine className="mt-2 h-3 w-24" />
    </div>
  );
}

export function StatCardsSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function ListSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="rounded-xl border border-ink-100 bg-surface p-4">
          <div className="flex items-center gap-3">
            <div className="size-10 animate-pulse rounded-lg bg-ink-100" />
            <div className="flex-1 space-y-2">
              <SkeletonLine className="h-3.5 w-1/3" />
              <SkeletonLine className="h-3 w-1/2" />
            </div>
            <SkeletonLine className="h-6 w-16 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 4 }) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink-100">
      <div className="border-b border-ink-100 bg-ink-50/60 p-3">
        <div className="flex gap-4">
          {Array.from({ length: cols }).map((_, i) => (
            <SkeletonLine key={i} className="h-3 flex-1" />
          ))}
        </div>
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="border-b border-ink-50 p-3.5 last:border-0">
          <div className="flex gap-4">
            {Array.from({ length: cols }).map((_, i) => (
              <SkeletonLine key={i} className="h-3.5 flex-1" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <SkeletonLine className="h-8 w-64" />
      <StatCardsSkeleton />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="min-w-0 space-y-3 lg:col-span-2">
          <SkeletonLine className="h-5 w-40" />
          <ListSkeleton rows={3} />
        </div>
        <div className="space-y-3">
          <SkeletonLine className="h-5 w-32" />
          <ListSkeleton rows={3} />
        </div>
      </div>
    </div>
  );
}
