import { Link } from "react-router-dom";
import { Plus, ClipboardList, Users } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { teacherService } from "../../services/teacherService";
import { formatDate } from "../../utils/format";

export default function TeacherAssignmentsPage() {
  const { user } = useAuth();
  const { data: assignments, loading, error, reload } = useAsync(
    () => teacherService.myAssignments(user.teacherId),
    [user.teacherId]
  );

  return (
    <div>
      <PageHeader
        title="Assignments"
        description="Create, edit, and manage assignments for your classes."
        actions={
          <Button as={Link} to="/teacher/assignments/new" icon={Plus}>
            New Assignment
          </Button>
        }
      />

      {loading && <ListSkeleton rows={4} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load your assignments." />}
      {!loading && !error && assignments.length === 0 && (
        <EmptyState
          icon={ClipboardList}
          title="No assignments yet"
          description="Create your first assignment to get started."
          actionLabel="New Assignment"
          onAction={() => (window.location.href = "/teacher/assignments/new")}
        />
      )}
      {!loading && !error && assignments.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {assignments.map((a) => (
            <Card key={a.id} hoverable>
              <Badge variant={a.subject?.color} className="mb-2">
                {a.subject?.name}
              </Badge>
              <h3 className="font-display text-[15px] font-semibold text-ink-900">{a.title}</h3>
              <p className="mt-1 text-xs text-ink-500">Due: {formatDate(a.dueDate)} · Max Marks: {a.maxMarks}</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <Button as={Link} to={`/teacher/assignments/${a.id}/submissions`} size="sm" icon={Users} className="flex-1">
                  Submissions
                </Button>
                <Button as={Link} to={`/teacher/assignments/${a.id}/edit`} size="sm" variant="secondary" className="flex-1">
                  Edit
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
