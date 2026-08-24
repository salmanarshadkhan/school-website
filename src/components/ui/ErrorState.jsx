import { AlertOctagon, RotateCcw } from "lucide-react";
import Button from "./Button";

export default function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this data. Please try again.",
  onRetry,
  className,
}) {
  return (
    <div className={`flex flex-col items-center justify-center px-6 py-14 text-center ${className || ""}`}>
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-danger-50 text-danger-600">
        <AlertOctagon className="size-7" />
      </div>
      <h3 className="font-display text-base font-semibold text-ink-900">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-ink-500">{description}</p>
      {onRetry && (
        <Button className="mt-5" variant="secondary" icon={RotateCcw} onClick={onRetry} size="sm">
          Try Again
        </Button>
      )}
    </div>
  );
}
