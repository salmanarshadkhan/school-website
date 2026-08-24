import Badge from "../ui/Badge";

const variants = {
  General: "neutral",
  Academic: "info",
  Exam: "accent",
  Assignment: "primary",
  Event: "success",
  Urgent: "danger",
};

export default function CategoryBadge({ category }) {
  return <Badge variant={variants[category] || "neutral"}>{category}</Badge>;
}
