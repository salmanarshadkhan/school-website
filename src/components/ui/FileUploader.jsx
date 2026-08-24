import { useCallback, useRef, useState } from "react";
import { UploadCloud, File as FileIcon, X, CheckCircle2 } from "lucide-react";
import { cn } from "../../utils/cn";
import { formatFileSize } from "../../utils/format";
import ProgressBar from "./ProgressBar";

export default function FileUploader({
  files = [],
  onFilesAdded,
  onRemove,
  accept = ".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.zip",
  maxSizeMb = 25,
  multiple = true,
  disabled = false,
}) {
  const [dragActive, setDragActive] = useState(false);
  const [rejection, setRejection] = useState("");
  const inputRef = useRef(null);

  const handleFiles = useCallback(
    (fileList) => {
      setRejection("");
      const incoming = Array.from(fileList);
      const tooBig = incoming.find((f) => f.size > maxSizeMb * 1024 * 1024);
      if (tooBig) {
        setRejection(`"${tooBig.name}" exceeds the ${maxSizeMb}MB limit.`);
        return;
      }
      onFilesAdded?.(multiple ? incoming : [incoming[0]]);
    },
    [onFilesAdded, maxSizeMb, multiple]
  );

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (!disabled) handleFiles(e.dataTransfer.files);
        }}
        onClick={() => !disabled && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && !disabled && inputRef.current?.click()}
        aria-label="Upload your assignment file"
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors",
          dragActive ? "border-primary-500 bg-primary-50" : "border-ink-200 bg-ink-50/50 hover:border-primary-300",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-primary-100 text-primary-700">
          <UploadCloud className="size-6" />
        </div>
        <p className="font-medium text-ink-800">
          <span className="hidden sm:inline">Drag &amp; drop your file here, or </span>
          <span className="text-primary-700 underline underline-offset-2">Choose File</span>
        </p>
        <p className="mt-1 text-xs text-ink-500">
          PDF, DOCX, PPTX, JPG, PNG, ZIP up to {maxSizeMb}MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          disabled={disabled}
          onChange={(e) => e.target.files.length && handleFiles(e.target.files)}
        />
      </div>

      {rejection && <p className="mt-2 text-xs font-medium text-danger-600">{rejection}</p>}

      {files.length > 0 && (
        <ul className="mt-4 space-y-2">
          {files.map((f, idx) => (
            <li
              key={`${f.name}-${idx}`}
              className="flex items-center gap-3 rounded-xl border border-ink-100 bg-surface p-3"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-info-50 text-info-600">
                <FileIcon className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{f.name}</p>
                <p className="text-xs text-ink-500">{formatFileSize(f.size)}</p>
                {f.progress !== undefined && f.progress < 100 && (
                  <div className="mt-1.5">
                    <ProgressBar value={f.progress} size="sm" />
                  </div>
                )}
              </div>
              {f.progress === 100 || f.progress === undefined ? (
                <CheckCircle2 className="size-4 shrink-0 text-success-500" />
              ) : null}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove?.(idx);
                }}
                aria-label={`Remove ${f.name}`}
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-ink-400 hover:bg-danger-50 hover:text-danger-600"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
