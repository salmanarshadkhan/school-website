import { Link } from "react-router-dom";
import Card, { CardHeader, CardTitle } from "../ui/Card";
import Badge from "../ui/Badge";
import Table from "../ui/Table";
import EmptyState from "../ui/EmptyState";
import { GraduationCap } from "lucide-react";

const remarkVariant = {
  Excellent: "success",
  Good: "info",
  Satisfactory: "warning",
  "Needs Improvement": "orange",
  Poor: "danger",
};

export default function RecentGradesTable({ grades }) {
  const columns = [
    { key: "subject", header: "Subject", render: (r) => r.subject?.name },
    { key: "title", header: "Assignment" },
    { key: "score", header: "Grade", render: (r) => `${r.marksObtained}/${r.maxMarks}` },
    {
      key: "remark",
      header: "Status",
      render: (r) => <Badge variant={remarkVariant[r.remark] || "neutral"}>{r.remark}</Badge>,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Grades</CardTitle>
        <Link to="/student/grades" className="text-sm font-medium text-primary-700 hover:underline">
          View all
        </Link>
      </CardHeader>
      {grades.length === 0 ? (
        <EmptyState icon={GraduationCap} title="No grades yet" description="Your graded assignments will appear here." />
      ) : (
        <Table columns={columns} data={grades} keyField="assignmentId" />
      )}
    </Card>
  );
}
