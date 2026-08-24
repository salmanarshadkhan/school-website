import { useForm } from "react-hook-form";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";

export default function GradeSubmissionModal({ open, onClose, student, assignment, existingGrade, onSave }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      marksObtained: existingGrade?.marksObtained ?? "",
      feedback: existingGrade?.feedback ?? "",
    },
  });

  async function onSubmit(values) {
    await onSave({ marksObtained: Number(values.marksObtained), feedback: values.feedback });
  }

  return (
    <Modal open={open} onClose={onClose} title={`Grade — ${student?.name}`} size="sm">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <p className="text-sm text-ink-500">{assignment?.title}</p>
        <Input
          label={`Marks Obtained (out of ${assignment?.maxMarks})`}
          type="number"
          min={0}
          max={assignment?.maxMarks}
          required
          error={errors.marksObtained?.message}
          {...register("marksObtained", {
            required: "Marks are required.",
            min: { value: 0, message: "Marks cannot be negative." },
            max: { value: assignment?.maxMarks, message: `Cannot exceed ${assignment?.maxMarks}.` },
          })}
        />
        <Textarea label="Feedback for Student" rows={4} placeholder="Write constructive feedback…" {...register("feedback")} />
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            Publish Grade
          </Button>
        </div>
      </form>
    </Modal>
  );
}
