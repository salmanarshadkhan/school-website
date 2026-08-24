import { useState } from "react";
import { Plus, Megaphone } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import Card from "../ui/Card";
import Button from "../ui/Button";
import EmptyState from "../ui/EmptyState";
import ErrorState from "../ui/ErrorState";
import { ListSkeleton } from "../ui/LoadingSkeleton";
import CategoryBadge from "./CategoryBadge";
import CreateAnnouncementModal from "./CreateAnnouncementModal";
import { useAsync } from "../../hooks/useAsync";
import { announcementService } from "../../services/announcementService";
import { formatDate } from "../../utils/format";

export default function AnnouncementsManager({ title, description, author }) {
  const [createOpen, setCreateOpen] = useState(false);
  const { data: announcements, loading, error, reload } = useAsync(() => announcementService.list(), []);

  return (
    <div>
      <PageHeader
        title={title}
        description={description}
        actions={
          <Button icon={Plus} onClick={() => setCreateOpen(true)}>
            Post Announcement
          </Button>
        }
      />

      {loading && <ListSkeleton rows={5} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load announcements." />}
      {!loading && !error && announcements.length === 0 && (
        <EmptyState icon={Megaphone} title="No announcements yet" description="Announcements you post will appear here." />
      )}
      {!loading && !error && announcements.length > 0 && (
        <div className="space-y-3">
          {announcements.map((a) => (
            <Card key={a.id}>
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <CategoryBadge category={a.category} />
                <span className="text-xs text-ink-400">{formatDate(a.date)}</span>
              </div>
              <h3 className="font-display text-[15px] font-semibold text-ink-900">{a.title}</h3>
              <p className="mt-0.5 text-xs text-ink-500">by {a.author}</p>
              <p className="mt-2 text-sm text-ink-600">{a.description}</p>
            </Card>
          ))}
        </div>
      )}

      <CreateAnnouncementModal open={createOpen} onClose={() => setCreateOpen(false)} author={author} onCreated={reload} />
    </div>
  );
}
