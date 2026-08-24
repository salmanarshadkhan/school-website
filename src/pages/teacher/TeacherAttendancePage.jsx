import { useEffect, useState } from "react";
import { CalendarCheck2 } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card, { CardHeader, CardTitle } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import { ListSkeleton } from "../../components/ui/LoadingSkeleton";
import ErrorState from "../../components/ui/ErrorState";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useToast } from "../../context/ToastContext";
import { teacherService } from "../../services/teacherService";
import { cn } from "../../utils/cn";

const STATUS_OPTIONS = [
  { value: "present", label: "Present", cls: "bg-success-500 text-white" },
  { value: "absent", label: "Absent", cls: "bg-danger-500 text-white" },
  { value: "late", label: "Late", cls: "bg-warning-500 text-white" },
];

const today = new Date().toISOString().slice(0, 10);

export default function TeacherAttendancePage() {
  const { user } = useAuth();
  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [date, setDate] = useState(today);
  const [records, setRecords] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const { data: classesList, loading, error } = useAsync(() => teacherService.myClasses(user.teacherId), [user.teacherId]);
  const { data: subjects } = useAsync(() => teacherService.mySubjects(user.teacherId), [user.teacherId]);

  useEffect(() => {
    if (classesList?.length && !classId) setClassId(classesList[0].id);
  }, [classesList, classId]);
  useEffect(() => {
    if (subjects?.length && !subjectId) setSubjectId(subjects[0].id);
  }, [subjects, subjectId]);

  const currentClass = classesList?.find((c) => c.id === classId);

  useEffect(() => {
    if (!currentClass) return;
    const initial = {};
    currentClass.roster.forEach((s) => (initial[s.id] = records[s.id] || "present"));
    setRecords(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [classId, subjectId, date]);

  async function handleSave() {
    setSaving(true);
    try {
      await teacherService.markAttendance(classId, subjectId, date, records);
      toast.success("Attendance saved successfully.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <ListSkeleton rows={5} />;
  if (error) return <ErrorState description="We couldn't load your classes." />;

  return (
    <div>
      <PageHeader title="Mark Attendance" description="Record daily attendance for your classes." />

      <Card className="mb-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <Select label="Class" value={classId} onChange={(e) => setClassId(e.target.value)}>
            {classesList.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — {c.section}
              </option>
            ))}
          </Select>
          <Select label="Subject" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
            {(subjects || []).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-800">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="block w-full rounded-xl border border-ink-200 bg-surface px-3.5 py-2.5 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10"
            />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <span className="flex items-center gap-2">
              <CalendarCheck2 className="size-4 text-primary-700" />
              {currentClass?.roster.length || 0} Students
            </span>
          </CardTitle>
          <Button size="sm" onClick={handleSave} loading={saving}>
            Save Attendance
          </Button>
        </CardHeader>

        <ul className="divide-y divide-ink-50">
          {currentClass?.roster.map((student) => (
            <li key={student.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-medium text-ink-900">{student.name}</p>
                <p className="text-xs text-ink-500">Roll #{student.rollNumber}</p>
              </div>
              <div className="flex gap-1.5">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setRecords((r) => ({ ...r, [student.id]: opt.value }))}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                      records[student.id] === opt.value ? opt.cls : "bg-ink-100 text-ink-500 hover:bg-ink-200"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
