import { useState } from "react";
import { Megaphone } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Tabs from "../../components/ui/Tabs";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import CategoryBadge from "../../components/announcements/CategoryBadge";
import { useAsync } from "../../hooks/useAsync";
import { announcementService } from "../../services/announcementService";
import { formatDate } from "../../utils/format";
import { cn } from "../../utils/cn";

const CATEGORIES = ["All", "General", "Academic", "Exam", "Assignment", "Event", "Urgent"];

export default function AnnouncementsPage() {
  const [category, setCategory] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const { data: announcements, loading, error, reload, setData } = useAsync(
    () => announcementService.list({ category }),
    [category]
  );

  async function handleExpand(a) {
    setExpandedId(expandedId === a.id ? null : a.id);
    if (!a.read) {
      await announcementService.markRead(a.id);
      setData((prev) => prev.map((x) => (x.id === a.id ? { ...x, read: true } : x)));
    }
  }

  return (
    <div>
      <PageHeader title="Announcements" description="Stay up to date with school news and updates." />

      <Tabs
        tabs={CATEGORIES.map((c) => ({ value: c, label: c }))}
        active={category}
        onChange={setCategory}
        className="mb-5"
      />

      {loading && <ListSkeleton rows={5} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load announcements." />}
      {!loading && !error && announcements.length === 0 && (
        <EmptyState icon={Megaphone} title="No announcements" description="There are no announcements in this category yet." />
      )}
      {!loading && !error && announcements.length > 0 && (
        <div key={category} className="animate-panel-in space-y-3">
          {announcements.map((a) => (
            <Card key={a.id} className={cn(!a.read && "border-l-4 border-l-primary-500")}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <CategoryBadge category={a.category} />
                    <span className="text-xs text-ink-400">{formatDate(a.date)}</span>
                    {!a.read && <span className="rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-semibold text-primary-700">NEW</span>}
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-ink-900">{a.title}</h3>
                  <p className="mt-0.5 text-xs text-ink-500">by {a.author}</p>
                </div>
              </div>
              <p className={cn("mt-3 text-sm text-ink-600", expandedId !== a.id && "line-clamp-2")}>{a.description}</p>
              <button
                onClick={() => handleExpand(a)}
                className="mt-2 text-xs font-medium text-primary-700 hover:underline"
              >
                {expandedId === a.id ? "Show Less" : "Read More"}
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
