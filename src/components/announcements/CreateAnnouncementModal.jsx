import { useForm } from "react-hook-form";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import { announcementService } from "../../services/announcementService";
import { useToast } from "../../context/ToastContext";

const CATEGORIES = ["General", "Academic", "Exam", "Assignment", "Event", "Urgent"];

export default function CreateAnnouncementModal({ open, onClose, author, onCreated }) {
  const toast = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { title: "", category: "General", description: "" } });

  async function onSubmit(values) {
    const record = await announcementService.create({ ...values, author });
    toast.success("Announcement posted successfully.");
    reset();
    onCreated?.(record);
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Post Announcement">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Title"
          required
          error={errors.title?.message}
          {...register("title", { required: "Title is required." })}
        />
        <Select label="Category" required {...register("category", { required: true })}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <Textarea
          label="Description"
          rows={4}
          required
          error={errors.description?.message}
          {...register("description", { required: "Description is required." })}
        />
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            Post Announcement
          </Button>
        </div>
      </form>
    </Modal>
  );
}
