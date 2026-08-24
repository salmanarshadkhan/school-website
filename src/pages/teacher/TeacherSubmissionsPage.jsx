import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import ErrorState from "../../components/ui/ErrorState";
import { TableSkeleton } from "../../components/ui/LoadingSkeleton";
import StatusBadge from "../../components/assignments/StatusBadge";
import GradeSubmissionModal from "../../components/grades/GradeSubmissionModal";
import { useAsync } from "../../hooks/useAsync";
import { useToast } from "../../context/ToastContext";
import { teacherService } from "../../services/teacherService";
import { formatDateTime } from "../../utils/format";

export default function TeacherSubmissionsPage() {
  const { id } = useParams();
  const toast = useToast();
  const [gradingRow, setGradingRow] = useState(null);

  const { data, loading, error, reload, setData } = useAsync(() => teacherService.rosterWithSubmissions(id), [id]);

  async function handleSaveGrade({ marksObtained, feedback }) {
    const grade = await teacherService.gradeSubmission(id, gradingRow.student.id, {
      marksObtained,
      feedback,
      maxMarks: data.assignment.maxMarks,
    });
    setData((prev) => ({
      ...prev,
      roster: prev.roster.map((r) =>
        r.student.id === gradingRow.student.id
          ? { ...r, status: "graded", submission: { ...r.submission, grade } }
          : r
      ),
    }));
    toast.success(`Grade published for ${gradingRow.student.name}.`);
    setGradingRow(null);
  }

  if (loading) return <TableSkeleton rows={6} cols={5} />;
  if (error) return <ErrorState onRetry={reload} description="We couldn't load submissions for this assignment." />;

  const { assignment, roster } = data;

  const columns = [
    { key: "name", header: "Student", render: (r) => r.student.name },
    { key: "rollNumber", header: "Roll #", render: (r) => r.student.rollNumber },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "submittedDate",
      header: "Submitted",
      render: (r) => (r.submission ? formatDateTime(r.submission.submittedDate) : "—"),
    },
    {
      key: "grade",
      header: "Marks",
      render: (r) => (r.submission?.grade ? `${r.submission.grade.marksObtained}/${assignment.maxMarks}` : "—"),
    },
    {
      key: "actions",
      header: "Actions",
      render: (r) => (
        <div className="flex justify-end gap-2">
          {r.submission && (
            <Button
              size="sm"
              variant="ghost"
              icon={Download}
              onClick={() => toast.info(`Downloading "${r.submission.file?.name}" — demo file.`)}
              aria-label="Download submission"
            />
          )}
          <Button size="sm" variant={r.submission ? "secondary" : "ghost"} disabled={!r.submission} onClick={() => setGradingRow(r)}>
            {r.submission?.grade ? "Edit Grade" : "Grade"}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Link to="/teacher/assignments" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-800">
        <ArrowLeft className="size-4" /> Back to Assignments
      </Link>
      <PageHeader
        title={assignment.title}
        description={`${assignment.subject?.name} · Max Marks: ${assignment.maxMarks} · Due ${assignment.dueDate}`}
      />

      <Card>
        <Table columns={columns} data={roster} keyField="id" />
      </Card>

      <GradeSubmissionModal
        open={!!gradingRow}
        onClose={() => setGradingRow(null)}
        student={gradingRow?.student}
        assignment={assignment}
        existingGrade={gradingRow?.submission?.grade}
        onSave={handleSaveGrade}
      />
    </div>
  );
}
