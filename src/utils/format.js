import { format, formatDistanceToNow, isPast, parseISO } from "date-fns";

export function formatDate(dateStr, pattern = "d MMM yyyy") {
  if (!dateStr) return "—";
  const d = typeof dateStr === "string" ? parseISO(dateStr) : dateStr;
  return format(d, pattern);
}

export function formatDateTime(dateStr) {
  if (!dateStr) return "—";
  const d = typeof dateStr === "string" ? parseISO(dateStr) : dateStr;
  return format(d, "d MMM yyyy, h:mm a");
}

export function relativeTime(dateStr) {
  if (!dateStr) return "—";
  const d = typeof dateStr === "string" ? parseISO(dateStr) : dateStr;
  return formatDistanceToNow(d, { addSuffix: true });
}

export function isOverdue(dateStr) {
  if (!dateStr) return false;
  const d = typeof dateStr === "string" ? parseISO(dateStr) : dateStr;
  return isPast(d);
}

export function percentage(obtained, total) {
  if (!total) return 0;
  return Math.round((obtained / total) * 1000) / 10;
}

export function gradeLetter(pct) {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  if (pct >= 50) return "D";
  return "F";
}

export function gradeRemark(pct) {
  if (pct >= 90) return "Excellent";
  if (pct >= 75) return "Good";
  if (pct >= 60) return "Satisfactory";
  if (pct >= 50) return "Needs Improvement";
  return "Poor";
}

export function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

export function formatFileSize(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}
