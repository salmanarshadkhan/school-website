import { useState } from "react";
import { useForm } from "react-hook-form";
import { MailCheck } from "lucide-react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { authService } from "../../services/authService";

export default function ForgotPasswordModal({ open, onClose }) {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { identifier: "" } });

  function handleClose() {
    setSent(false);
    setServerError("");
    reset();
    onClose();
  }

  async function onSubmit(values) {
    setServerError("");
    try {
      await authService.requestPasswordReset(values.identifier.trim());
      setSent(true);
    } catch (err) {
      setServerError(err.message);
    }
  }

  return (
    <Modal open={open} onClose={handleClose} title="Reset your password" size="sm">
      {sent ? (
        <div className="flex flex-col items-center py-4 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-success-50 text-success-600">
            <MailCheck className="size-7" />
          </div>
          <h3 className="font-display text-base font-semibold text-ink-900">Check your email</h3>
          <p className="mt-1.5 max-w-xs text-sm text-ink-500">
            If an account matches those details, we've sent password reset instructions.
          </p>
          <Button className="mt-6" fullWidth onClick={handleClose}>
            Back to Login
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <p className="mb-4 text-sm text-ink-500">
            Enter your registered email or student ID and we'll send you instructions to reset your password.
          </p>
          {serverError && (
            <div className="mb-4 rounded-xl border border-danger-100 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-700">
              {serverError}
            </div>
          )}
          <Input
            label="Email or Student ID"
            required
            error={errors.identifier?.message}
            {...register("identifier", { required: "This field is required." })}
          />
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              Send Reset Link
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
