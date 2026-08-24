import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";
import ErrorState from "../../components/ui/ErrorState";
import { SkeletonLine } from "../../components/ui/LoadingSkeleton";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useToast } from "../../context/ToastContext";
import { teacherService } from "../../services/teacherService";

export default function TeacherAssignmentFormPage() {
  const { user } = useAuth();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();

  const { data: subjects, loading: loadingSubjects } = useAsync(() => teacherService.mySubjects(user.teacherId), [user.teacherId]);
  const { data: existing, loading: loadingExisting, error } = useAsync(
    () => (isEdit ? teacherService.getAssignment(id) : Promise.resolve(null)),
    [id]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      subjectId: "",
      description: "",
      instructions: "",
      dueDate: "",
      maxMarks: 20,
    },
  });

  useEffect(() => {
    if (existing) {
      reset({
        title: existing.title,
        subjectId: existing.subjectId,
        description: existing.description,
        instructions: existing.instructions,
        dueDate: existing.dueDate,
        maxMarks: existing.maxMarks,
      });
    } else if (subjects?.length && !isEdit) {
      reset((prev) => ({ ...prev, subjectId: subjects[0].id }));
    }
  }, [existing, subjects, isEdit, reset]);

  if (isEdit && loadingExisting) return <SkeletonLine className="h-40 w-full" />;
  if (isEdit && error) return <ErrorState description="We couldn't load this assignment for editing." />;

  async function onSubmit(values) {
    try {
      if (isEdit) {
        await teacherService.updateAssignment(id, { ...values, maxMarks: Number(values.maxMarks) });
        toast.success("Assignment updated successfully.");
      } else {
        await teacherService.createAssignment({
          ...values,
          maxMarks: Number(values.maxMarks),
          teacherId: user.teacherId,
        });
        toast.success("Assignment created and published to students.");
      }
      navigate("/teacher/assignments");
    } catch (err) {
      toast.error(err.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/teacher/assignments" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-800">
        <ArrowLeft className="size-4" /> Back to Assignments
      </Link>
      <PageHeader title={isEdit ? "Edit Assignment" : "Create Assignment"} />

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            label="Assignment Title"
            required
            error={errors.title?.message}
            {...register("title", { required: "Title is required." })}
          />

          <Select label="Subject" required disabled={loadingSubjects} {...register("subjectId", { required: true })}>
            {(subjects || []).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>

          <Textarea
            label="Description"
            rows={3}
            required
            error={errors.description?.message}
            {...register("description", { required: "Description is required." })}
          />

          <Textarea label="Instructions" rows={3} {...register("instructions")} />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Due Date"
              type="date"
              required
              error={errors.dueDate?.message}
              {...register("dueDate", { required: "Due date is required." })}
            />
            <Input
              label="Max Marks"
              type="number"
              min={1}
              required
              error={errors.maxMarks?.message}
              {...register("maxMarks", { required: true, min: { value: 1, message: "Must be at least 1." } })}
            />
          </div>

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="secondary" onClick={() => navigate("/teacher/assignments")}>
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              {isEdit ? "Save Changes" : "Publish Assignment"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
