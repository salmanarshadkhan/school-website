import { initials } from "../../utils/format";
import { cn } from "../../utils/cn";

const sizes = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
  xl: "size-24 text-2xl",
};

const palette = [
  "bg-primary-100 text-primary-800",
  "bg-accent-100 text-accent-800",
  "bg-info-50 text-info-700",
  "bg-orange-50 text-orange-700",
];

function colorFor(name = "") {
  const idx = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length;
  return palette[idx];
}

export default function Avatar({ name = "", src, size = "md", className, ring = false }) {
  return (
    <div
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full font-semibold",
        sizes[size],
        !src && colorFor(name),
        ring && "ring-2 ring-surface",
        className
      )}
    >
      {src ? (
        <img src={src} alt={name} className="size-full rounded-full object-cover" />
      ) : (
        <span aria-hidden="true">{initials(name) || "?"}</span>
      )}
    </div>
  );
}
