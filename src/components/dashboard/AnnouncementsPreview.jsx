import { Link } from "react-router-dom";
import Card, { CardHeader, CardTitle } from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import CategoryBadge from "../announcements/CategoryBadge";
import { formatDate } from "../../utils/format";
import { Megaphone } from "lucide-react";

export default function AnnouncementsPreview({ announcements }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Announcements</CardTitle>
        <Link to="/student/announcements" className="text-sm font-medium text-primary-700 hover:underline">
          View all
        </Link>
      </CardHeader>

      {announcements.length === 0 ? (
        <EmptyState icon={Megaphone} title="No announcements" description="School announcements will appear here." />
      ) : (
        <ul className="space-y-4">
          {announcements.map((a) => (
            <li key={a.id} className="border-b border-ink-50 pb-4 last:border-0 last:pb-0">
              <div className="mb-1 flex items-center gap-2">
                <CategoryBadge category={a.category} />
                <span className="text-xs text-ink-400">{formatDate(a.date)}</span>
                {!a.read && <span className="size-1.5 rounded-full bg-primary-600" aria-label="Unread" />}
              </div>
              <p className="text-sm font-semibold text-ink-900">{a.title}</p>
              <p className="mt-0.5 line-clamp-2 text-sm text-ink-500">{a.description}</p>
              <Link
                to="/student/announcements"
                className="mt-1 inline-block text-xs font-medium text-primary-700 hover:underline"
              >
                Read More
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
