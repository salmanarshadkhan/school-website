import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../utils/cn";

const variants = {
  primary:
    "bg-brand text-white hover:bg-brand-hover active:bg-brand-active shadow-sm disabled:bg-brand/40",
  secondary:
    "bg-surface text-ink-800 border border-ink-200 hover:bg-ink-50 active:bg-ink-100 disabled:text-ink-300",
  accent:
    "bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700 shadow-sm disabled:bg-accent-200",
  danger:
    "bg-danger-solid text-white hover:bg-danger-solid-hover active:bg-danger-solid-hover shadow-sm disabled:bg-danger-solid/40",
  ghost:
    "bg-transparent text-ink-700 hover:bg-ink-100 active:bg-ink-200 disabled:text-ink-300",
  outline:
    "bg-transparent text-primary-700 border border-primary-200 hover:bg-primary-50 disabled:text-primary-200",
};

const sizes = {
  sm: "text-sm px-3 py-1.5 gap-1.5 rounded-lg",
  md: "text-sm px-4 py-2.5 gap-2 rounded-xl",
  lg: "text-base px-5 py-3 gap-2 rounded-xl",
};

const Button = forwardRef(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      icon: Icon,
      iconPosition = "left",
      fullWidth = false,
      as: Tag = "button",
      children,
      ...props
    },
    ref
  ) => {
    const isButtonTag = Tag === "button";
    return (
      <Tag
        ref={ref}
        {...(isButtonTag ? { disabled: disabled || loading } : {})}
        aria-disabled={!isButtonTag && (disabled || loading) ? true : undefined}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors duration-150 whitespace-nowrap select-none",
          "disabled:cursor-not-allowed",
          "min-h-[44px] sm:min-h-0",
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          !isButtonTag && (disabled || loading) && "pointer-events-none opacity-60",
          className
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          Icon && iconPosition === "left" && <Icon className="size-4" aria-hidden="true" />
        )}
        {children && <span>{children}</span>}
        {!loading && Icon && iconPosition === "right" && (
          <Icon className="size-4" aria-hidden="true" />
        )}
      </Tag>
    );
  }
);
Button.displayName = "Button";

export default Button;
