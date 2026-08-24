import { useMemo, useState } from "react";
import { Search, ClipboardCheck } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Tabs from "../../components/ui/Tabs";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import AssignmentCard from "../../components/assignments/AssignmentCard";
import { useAsync } from "../../hooks/useAsync";
import { assignmentService } from "../../services/assignmentService";
import { subjects } from "../../data/subjects";

const STATUS_TABS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "submitted", label: "Submitted" },
  { value: "graded", label: "Graded" },
  { value: "overdue", label: "Overdue" },
  { value: "late", label: "Late" },
];

export default function AssignmentsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [subjectId, setSubjectId] = useState("");
  const [search, setSearch] = useState("");

  const { data: allAssignments, loading, error, reload } = useAsync(() => assignmentService.list(), []);

  const counts = useMemo(() => {
    if (!allAssignments) return {};
    return allAssignments.reduce(
      (acc, a) => ({ ...acc, [a.status]: (acc[a.status] || 0) + 1 }),
      { all: allAssignments.length }
    );
  }, [allAssignments]);

  const filtered = useMemo(() => {
    if (!allAssignments) return [];
    return allAssignments.filter((a) => {
      if (activeTab !== "all" && a.status !== activeTab) return false;
      if (subjectId && a.subjectId !== subjectId) return false;
      if (search && !a.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [allAssignments, activeTab, subjectId, search]);

  return (
    <div>
      <PageHeader title="Assignments" description="Track, submit, and review feedback on all your assignments." />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:w-64">
          <Input placeholder="Search assignments…" icon={Search} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="sm:w-56">
          <Select value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
            <option value="">All Subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <Tabs
        tabs={STATUS_TABS.map((t) => ({ ...t, count: counts[t.value] ?? 0 }))}
        active={activeTab}
        onChange={setActiveTab}
        className="mb-5"
      />

      {loading && <ListSkeleton rows={4} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load your assignments. Please try again." />}
      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          icon={ClipboardCheck}
          title="No assignments found"
          description="Try adjusting your filters, or check back later for new assignments."
        />
      )}
      {!loading && !error && filtered.length > 0 && (
        // Keyed on the tab only, so switching status replays the transition
        // while typing in the search box does not.
        <div key={activeTab} className="animate-panel-in grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((a) => (
            <AssignmentCard key={a.id} assignment={a} />
          ))}
        </div>
      )}
    </div>
  );
}
