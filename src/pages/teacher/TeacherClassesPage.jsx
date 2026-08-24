import { useState } from "react";
import { Users } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import ErrorState from "../../components/ui/ErrorState";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { teacherService } from "../../services/teacherService";

export default function TeacherClassesPage() {
  const { user } = useAuth();
  const [activeClass, setActiveClass] = useState(null);
  const { data: classesList, loading, error, reload } = useAsync(() => teacherService.myClasses(user.teacherId), [user.teacherId]);

  const current = activeClass ? classesList?.find((c) => c.id === activeClass) : classesList?.[0];

  const columns = [
    { key: "rollNumber", header: "Roll #", className: "w-16" },
    { key: "name", header: "Name" },
    { key: "studentId", header: "Student ID" },
    { key: "status", header: "Status", render: (r) => <Badge variant={r.status === "active" ? "success" : "neutral"}>{r.status}</Badge> },
  ];

  return (
    <div>
      <PageHeader title="My Classes" description="Classes and sections you teach this academic session." />

      {loading && <ListSkeleton rows={4} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load your classes." />}

      {!loading && !error && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="min-w-0 space-y-3 lg:col-span-1">
            {classesList.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveClass(c.id)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  (activeClass || classesList[0].id) === c.id ? "border-primary-300 bg-primary-50" : "border-ink-100 bg-surface hover:bg-ink-50"
                }`}
              >
                <p className="font-display font-semibold text-ink-900">
                  {c.name} — Section {c.section}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-500">
                  <Users className="size-3.5" /> {c.studentCount} students
                </p>
              </button>
            ))}
          </div>

          <div className="min-w-0 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  {current?.name} — Section {current?.section} Roster
                </CardTitle>
              </CardHeader>
              <Table columns={columns} data={current?.roster || []} keyField="id" />
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
