import { forwardRef } from "react";
import { cn } from "../../utils/cn";

const Textarea = forwardRef(({ className, label, error, hint, id, required, ...props }, ref) => {
  const areaId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={areaId} className="mb-1.5 block text-sm font-medium text-ink-800">
          {label}
          {required && <span className="ml-0.5 text-danger-600">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={areaId}
        aria-invalid={!!error}
        className={cn(
          "block w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink-900 shadow-sm transition-colors",
          "placeholder:text-ink-400",
          "focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10",
          error ? "border-danger-400" : "border-ink-200",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs font-medium text-danger-600">{error}</p>}
      {!error && hint && <p className="mt-1.5 text-xs text-ink-500">{hint}</p>}
    </div>
  );
});
Textarea.displayName = "Textarea";

export default Textarea;
