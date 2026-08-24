import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";

const Select = forwardRef(
  ({ className, label, error, hint, required, id, children, ...props }, ref) => {
    const selectId = id || props.name;
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="mb-1.5 block text-sm font-medium text-ink-800">
            {label}
            {required && <span className="ml-0.5 text-danger-600">*</span>}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={!!error}
            className={cn(
              "block w-full appearance-none rounded-xl border bg-surface px-3.5 py-2.5 pr-9 text-sm text-ink-900 shadow-sm transition-colors",
              "focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10",
              "min-h-[44px]",
              error ? "border-danger-400" : "border-ink-200",
              props.disabled && "cursor-not-allowed bg-ink-50 text-ink-400",
              className
            )}
            {...props}
          >
            {children}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
        </div>
        {error && <p className="mt-1.5 text-xs font-medium text-danger-600">{error}</p>}
        {!error && hint && <p className="mt-1.5 text-xs text-ink-500">{hint}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";

export default Select;
