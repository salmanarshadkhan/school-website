import { useState } from "react";
import Card, { CardHeader, CardTitle } from "../ui/Card";
import FileUploader from "../ui/FileUploader";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import ConfirmDialog from "../ui/ConfirmDialog";
import { useToast } from "../../context/ToastContext";
import { assignmentService } from "../../services/assignmentService";

export default function SubmissionForm({ assignment, onSubmitted }) {
  const [files, setFiles] = useState([]);
  const [comment, setComment] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const toast = useToast();

  const canSubmit = files.length > 0;

  async function handleConfirm() {
    setSubmitting(true);
    setError("");
    try {
      const updated = await assignmentService.submit(assignment.id, { file: files[0], comment });
      toast.success("Your assignment has been submitted.");
      onSubmitted(updated);
    } catch (err) {
      setError(err.message || "Submission failed. Please try again.");
      setConfirmOpen(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit Assignment</CardTitle>
      </CardHeader>

      {error && (
        <div className="mb-4 rounded-xl border border-danger-100 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-700">
          {error}
        </div>
      )}

      <label className="mb-1.5 block text-sm font-medium text-ink-800">Upload your assignment</label>
      <FileUploader
        files={files}
        onFilesAdded={(newFiles) => setFiles((f) => [...f, ...newFiles])}
        onRemove={(idx) => setFiles((f) => f.filter((_, i) => i !== idx))}
        multiple={false}
      />

      <div className="mt-4">
        <Textarea
          label="Comments (optional)"
          rows={3}
          placeholder="Add any notes for your teacher…"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>

      <Button
        className="mt-5"
        fullWidth
        disabled={!canSubmit}
        onClick={() => setConfirmOpen(true)}
      >
        Submit Assignment
      </Button>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => !submitting && setConfirmOpen(false)}
        onConfirm={handleConfirm}
        loading={submitting}
        title="Submit this assignment?"
        description="Are you sure you want to submit this assignment? You won't be able to change your file after this."
        confirmLabel="Yes, Submit"
      />
    </Card>
  );
}
