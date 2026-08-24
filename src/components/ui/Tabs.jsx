import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "../../utils/cn";

export default function Tabs({ tabs, active, onChange, className }) {
  const tabRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  // Held false for the first paint so the bar doesn't visibly slide in from
  // x=0 on mount; it only animates when moving between real tabs.
  const [ready, setReady] = useState(false);

  // Callers usually build `tabs` inline, so it's a new array every render.
  // Depend on a primitive signature instead of the array identity, otherwise
  // the layout effect re-runs on every render.
  const signature = tabs.map((t) => `${t.value}:${t.count ?? ""}`).join("|");

  const measure = useCallback(() => {
    const el = tabRefs.current[active];
    if (!el) return;
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  useLayoutEffect(() => {
    measure();
  }, [measure, signature]);

  // A timer rather than requestAnimationFrame: rAF is suspended while the
  // document is hidden (background tab), which would leave the indicator
  // permanently untransitioned.
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 50);
    return () => clearTimeout(id);
  }, []);

  // Keep the selected tab in view when the strip scrolls horizontally on mobile.
  useEffect(() => {
    tabRefs.current[active]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [active]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <div
      className={cn("no-scrollbar relative flex gap-1 overflow-x-auto border-b border-ink-100", className)}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.value;
        return (
          <button
            key={tab.value}
            ref={(el) => {
              tabRefs.current[tab.value] = el;
            }}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.value)}
            className={cn(
              "shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors duration-200",
              isActive ? "text-primary-700" : "text-ink-500 hover:text-ink-800"
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={cn(
                  "ml-2 rounded-full px-1.5 py-0.5 text-xs transition-colors duration-200",
                  isActive ? "bg-primary-100 text-primary-700" : "bg-ink-100 text-ink-500"
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-primary-700",
          ready && "transition-[transform,width] duration-300 ease-out"
        )}
        style={{ transform: `translateX(${indicator.left}px)`, width: `${indicator.width}px` }}
      />
    </div>
  );
}
