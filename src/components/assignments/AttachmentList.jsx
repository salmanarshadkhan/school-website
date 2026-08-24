import { FileText, Download } from "lucide-react";
import { formatFileSize } from "../../utils/format";
import { useToast } from "../../context/ToastContext";

export default function AttachmentList({ attachments }) {
  const toast = useToast();

  if (!attachments || attachments.length === 0) {
    return <p className="text-sm text-ink-500">No resources attached to this assignment.</p>;
  }

  return (
    <ul className="space-y-2">
      {attachments.map((file) => (
        <li key={file.name} className="flex items-center gap-3 rounded-xl border border-ink-100 p-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
            <FileText className="size-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
            <p className="text-xs text-ink-500">{formatFileSize(file.size)}</p>
          </div>
          <button
            onClick={() => toast.info(`Downloading "${file.name}" — this is a demo file.`)}
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-ink-500 hover:bg-primary-50 hover:text-primary-700"
            aria-label={`Download ${file.name}`}
          >
            <Download className="size-4" />
          </button>
        </li>
      ))}
    </ul>
  );
}
