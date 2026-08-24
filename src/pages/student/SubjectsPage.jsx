import { BookOpen } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import ProgressBar from "../../components/ui/ProgressBar";
import ErrorState from "../../components/ui/ErrorState";
import { SkeletonCard } from "../../components/ui/LoadingSkeleton";
import { useAsync } from "../../hooks/useAsync";
import { subjects } from "../../data/subjects";
import { getTeacherById } from "../../data/teachers";
import { attendanceService } from "../../services/attendanceService";
import { gradeService } from "../../services/gradeService";

export default function SubjectsPage() {
  const { data, loading, error, reload } = useAsync(async () => {
    const [attendance, grades] = await Promise.all([attendanceService.overview(), gradeService.listSubjectGrades()]);
    return subjects.map((s) => ({
      ...s,
      attendancePercent: attendance.subjects.find((a) => a.subjectId === s.id)?.percentage ?? 0,
      grade: grades.find((g) => g.subjectId === s.id),
    }));
  }, []);

  return (
    <div>
      <PageHeader title="My Subjects" description="Grade 12 — Section A · Academic Session 2026–2027" />
      {error && <ErrorState onRetry={reload} description="We couldn't load your subjects. Please try again." />}
      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonCard key={i} className="h-44" />
          ))}
        </div>
      )}
      {!loading && !error && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((s) => (
            <Card key={s.id} hoverable>
              <div className="mb-3 flex items-start justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                  <BookOpen className="size-5" />
                </div>
                <Badge variant={s.color}>{s.code}</Badge>
              </div>
              <h3 className="font-display text-base font-semibold text-ink-900">{s.name}</h3>
              <div className="mt-2 flex items-center gap-2">
                <Avatar name={getTeacherById(s.teacherId)?.name} size="sm" />
                <p className="text-sm text-ink-500">{getTeacherById(s.teacherId)?.name}</p>
              </div>
              <div className="mt-4 space-y-2.5">
                <ProgressBar label="Attendance" value={s.attendancePercent} showValue color="success" size="sm" />
                <ProgressBar label="Grade" value={s.grade?.percentage || 0} showValue color="primary" size="sm" />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
