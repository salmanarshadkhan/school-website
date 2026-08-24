import Modal from "./Modal";
import Button from "./Button";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "primary",
  loading = false,
  icon: Icon = AlertTriangle,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <div className="flex gap-3">
        <div
          className={
            variant === "danger"
              ? "flex size-10 shrink-0 items-center justify-center rounded-full bg-danger-50 text-danger-600"
              : "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700"
          }
        >
          <Icon className="size-5" />
        </div>
        <p className="pt-1.5 text-sm text-ink-600">{description}</p>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button variant={variant === "danger" ? "danger" : "primary"} onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
