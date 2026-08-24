import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { cn } from "../../utils/cn";

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "Auto", icon: Monitor },
];

/** Segmented light/dark/system control used in the header menu and mobile sheet. */
export default function ThemeToggle({ className }) {
  const { theme, setTheme } = useTheme();

  return (
    <div className={cn("px-3.5 py-2.5", className)}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">Appearance</p>
      <div
        role="radiogroup"
        aria-label="Colour theme"
        className="flex gap-1 rounded-xl bg-ink-100 p-1"
      >
        {OPTIONS.map((opt) => {
          const isActive = theme === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={(e) => {
                // The header menu closes on click; keep it open while switching.
                e.stopPropagation();
                setTheme(opt.value);
              }}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "bg-surface text-ink-900 shadow-sm"
                  : "text-ink-500 hover:text-ink-800"
              )}
            >
              <opt.icon className="size-3.5" aria-hidden="true" />
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
