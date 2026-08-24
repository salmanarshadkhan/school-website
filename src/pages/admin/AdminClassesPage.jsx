import PageHeader from "../../components/layout/PageHeader";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import ErrorState from "../../components/ui/ErrorState";
import { TableSkeleton } from "../../components/ui/LoadingSkeleton";
import Tabs from "../../components/ui/Tabs";
import { useState } from "react";
import { useAsync } from "../../hooks/useAsync";
import { adminService } from "../../services/adminService";

export default function AdminClassesPage() {
  const [tab, setTab] = useState("classes");
  const { data: classesList, loading: loadingClasses, error: errorClasses } = useAsync(() => adminService.listClasses(), []);
  const { data: subjectsList, loading: loadingSubjects, error: errorSubjects } = useAsync(() => adminService.listSubjects(), []);

  const classColumns = [
    { key: "name", header: "Class", render: (r) => `${r.name} — Section ${r.section}` },
    { key: "classTeacher", header: "Class Teacher", render: (r) => r.classTeacher?.name },
    { key: "studentCount", header: "Students", className: "text-right" },
    { key: "session", header: "Session" },
  ];

  const subjectColumns = [
    { key: "name", header: "Subject", render: (r) => <Badge variant={r.color}>{r.name}</Badge> },
    { key: "code", header: "Code" },
    { key: "teacher", header: "Teacher", render: (r) => r.teacher?.name },
  ];

  return (
    <div>
      <PageHeader title="Classes & Subjects" description="Manage class sections and subject assignments." />

      <Tabs
        tabs={[
          { value: "classes", label: "Classes" },
          { value: "subjects", label: "Subjects" },
        ]}
        active={tab}
        onChange={setTab}
        className="mb-5"
      />

      {tab === "classes" && (
        <Card className="animate-panel-in">
          <CardHeader>
            <CardTitle>Classes</CardTitle>
          </CardHeader>
          {loadingClasses && <TableSkeleton rows={3} cols={4} />}
          {errorClasses && <ErrorState description="We couldn't load classes." />}
          {!loadingClasses && !errorClasses && <Table columns={classColumns} data={classesList} keyField="id" />}
        </Card>
      )}

      {tab === "subjects" && (
        <Card className="animate-panel-in">
          <CardHeader>
            <CardTitle>Subjects</CardTitle>
          </CardHeader>
          {loadingSubjects && <TableSkeleton rows={5} cols={3} />}
          {errorSubjects && <ErrorState description="We couldn't load subjects." />}
          {!loadingSubjects && !errorSubjects && <Table columns={subjectColumns} data={subjectsList} keyField="id" />}
        </Card>
      )}
    </div>
  );
}
