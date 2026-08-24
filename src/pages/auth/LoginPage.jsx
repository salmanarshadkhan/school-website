import { useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Mail, Lock, GraduationCap, Info } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Logo from "../../components/layout/Logo";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import ForgotPasswordModal from "./ForgotPasswordModal";

const DEMO_ACCOUNTS = [
  { role: "Student", identifier: "SSP-2026-001", password: "student123" },
  { role: "Teacher", identifier: "imran.qureshi@salmanschools.edu.pk", password: "teacher123" },
  { role: "Admin", identifier: "admin@salmanschools.edu.pk", password: "admin123" },
];

export default function LoginPage() {
  const { user, login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState("");
  const [forgotOpen, setForgotOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { identifier: "", password: "", remember: true } });

  if (user) {
    return <Navigate to={location.state?.from?.pathname || `/${user.role}/dashboard`} replace />;
  }

  async function onSubmit(values) {
    setServerError("");
    try {
      const loggedInUser = await login(values.identifier.trim(), values.password, values.remember);
      toast.success(`Welcome back, ${loggedInUser.name.split(" ")[0]}!`);
      navigate(`/${loggedInUser.role}/dashboard`, { replace: true });
    } catch (err) {
      setServerError(err.message || "Something went wrong. Please try again.");
    }
  }

  function fillDemo(account) {
    setValue("identifier", account.identifier);
    setValue("password", account.password);
  }

  return (
    <div className="flex min-h-screen bg-ink-50">
      {/* Brand panel */}
      <div className="relative hidden w-[45%] flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-deep-1 via-brand-deep-2 to-brand-deep-3 p-10 text-white lg:flex xl:p-14">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 60% 70%, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <Logo showName className="[&_p:first-child]:text-white [&_p:last-child]:text-accent-400" />
        <div className="relative">
          <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
            <GraduationCap className="size-7" />
          </div>
          <h2 className="font-display text-3xl font-bold leading-tight xl:text-4xl">
            Empowering students across Pakistan to learn without limits.
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            One platform for assignments, grades, attendance, and school life — built for students, teachers, and
            parents alike.
          </p>
        </div>
        <p className="relative text-sm text-white/60">© 2026 Salman International School. All rights reserved.</p>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 flex-col justify-center px-5 py-10 sm:px-8 md:px-16 lg:px-14 xl:px-20">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          <h1 className="font-display text-2xl font-bold text-ink-900">Welcome back</h1>
          <p className="mt-1.5 text-sm text-ink-500">Sign in to your Salman International School LMS account.</p>

          {serverError && (
            <div className="mt-5 rounded-xl border border-danger-100 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
            <Input
              label="Email or Student ID"
              placeholder="you@salmanschools.edu.pk or SSP-2026-001"
              icon={Mail}
              required
              error={errors.identifier?.message}
              {...register("identifier", { required: "Email or Student ID is required." })}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={Lock}
              required
              error={errors.password?.message}
              {...register("password", {
                required: "Password is required.",
                minLength: { value: 6, message: "Password must be at least 6 characters." },
              })}
            />

            <div className="flex items-center justify-between">
              <label className="flex select-none items-center gap-2 text-sm text-ink-600">
                <input
                  type="checkbox"
                  className="size-4 rounded border-ink-300 text-primary-700 focus:ring-primary-500"
                  {...register("remember")}
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-sm font-medium text-primary-700 hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" fullWidth loading={isSubmitting} size="lg">
              Log In
            </Button>
          </form>

          <div className="mt-8 rounded-xl border border-dashed border-ink-200 bg-surface p-4">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-ink-400">Demo accounts</p>
            <p className="mb-3 flex items-start gap-2 text-xs leading-relaxed text-ink-500">
              <Info className="mt-px size-3.5 shrink-0 text-ink-400" />
              <span>
                This is a demo — sample data only. Anything you submit or change resets when the page reloads. Tap an
                account below to fill in the login.
              </span>
            </p>
            <div className="space-y-1.5">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => fillDemo(acc)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs hover:bg-ink-50"
                >
                  <span className="font-medium text-ink-700">{acc.role}</span>
                  <span className="text-ink-400">{acc.identifier}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ForgotPasswordModal open={forgotOpen} onClose={() => setForgotOpen(false)} />
    </div>
  );
}
