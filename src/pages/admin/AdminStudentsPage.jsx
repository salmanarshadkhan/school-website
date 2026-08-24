import { useState } from "react";
import { Search, Users } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { TableSkeleton } from "../../components/ui/LoadingSkeleton";
import { useAsync } from "../../hooks/useAsync";
import { useToast } from "../../context/ToastContext";
import { adminService } from "../../services/adminService";
import { classes } from "../../data/classes";

export default function AdminStudentsPage() {
  const [search, setSearch] = useState("");
  const [classId, setClassId] = useState("");
  const toast = useToast();

  const { data: students, loading, error, reload, setData } = useAsync(
    () => adminService.listStudents({ search, classId }),
    [search, classId]
  );

  async function handleToggle(student) {
    const updated = await adminService.toggleStudentStatus(student.id);
    setData((prev) => prev.map((s) => (s.id === student.id ? { ...s, ...updated } : s)));
    toast.success(`${student.name} marked as ${updated.status}.`);
  }

  const columns = [
    { key: "studentId", header: "Student ID" },
    { key: "name", header: "Name" },
    { key: "classId", header: "Class", render: (r) => classes.find((c) => c.id === r.classId)?.name + " - " + classes.find((c) => c.id === r.classId)?.section },
    { key: "rollNumber", header: "Roll #" },
    { key: "status", header: "Status", render: (r) => <Badge variant={r.status === "active" ? "success" : "neutral"}>{r.status}</Badge> },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <Button size="sm" variant="secondary" onClick={() => handleToggle(r)}>
          {r.status === "active" ? "Deactivate" : "Activate"}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Manage Students" description="View, search, and manage student accounts." />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="sm:w-64">
          <Input placeholder="Search by name or ID…" icon={Search} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="sm:w-56">
          <Select value={classId} onChange={(e) => setClassId(e.target.value)}>
            <option value="">All Classes</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — {c.section}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {loading && <TableSkeleton rows={6} cols={6} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load students." />}
      {!loading && !error && students.length === 0 && (
        <EmptyState icon={Users} title="No students found" description="Try adjusting your search or filters." />
      )}
      {!loading && !error && students.length > 0 && (
        <Card>
          <Table columns={columns} data={students} keyField="id" />
        </Card>
      )}
    </div>
  );
}
