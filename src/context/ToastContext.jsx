import { createContext, useCallback, useContext, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "../utils/cn";

const ToastContext = createContext(null);

const icons = {
  success: { Icon: CheckCircle2, cls: "text-success-600 bg-success-50" },
  error: { Icon: XCircle, cls: "text-danger-600 bg-danger-50" },
  info: { Icon: Info, cls: "text-info-600 bg-info-50" },
  warning: { Icon: AlertTriangle, cls: "text-warning-600 bg-warning-50" },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const push = useCallback(
    (message, type = "info", opts = {}) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setToasts((t) => [...t, { id, message, type, title: opts.title }]);
      setTimeout(() => remove(id), opts.duration || 4500);
      return id;
    },
    [remove]
  );

  const toast = {
    success: (msg, opts) => push(msg, "success", opts),
    error: (msg, opts) => push(msg, "error", opts),
    info: (msg, opts) => push(msg, "info", opts),
    warning: (msg, opts) => push(msg, "warning", opts),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {createPortal(
        <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4 sm:right-4 sm:left-auto sm:items-end">
          {toasts.map((t) => {
            const { Icon, cls } = icons[t.type];
            return (
              <div
                key={t.id}
                className="animate-toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border border-ink-100 bg-surface p-4 shadow-[var(--shadow-modal)]"
                role="status"
              >
                <div className={cn("flex size-8 shrink-0 items-center justify-center rounded-full", cls)}>
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  {t.title && <p className="text-sm font-semibold text-ink-900">{t.title}</p>}
                  <p className="text-sm text-ink-700">{t.message}</p>
                </div>
                <button onClick={() => remove(t.id)} className="text-ink-400 hover:text-ink-700" aria-label="Dismiss">
                  <X className="size-4" />
                </button>
              </div>
            );
          })}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
