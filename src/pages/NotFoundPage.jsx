import { Link } from "react-router-dom";
import { CompassIcon } from "lucide-react";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink-50 px-6 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-primary-50 text-primary-700">
        <CompassIcon className="size-8" />
      </div>
      <h1 className="font-display text-3xl font-bold text-ink-900">404</h1>
      <p className="mt-2 text-ink-500">This page doesn't exist or has been moved.</p>
      <Button as={Link} to="/" className="mt-6">
        Back to Home
      </Button>
    </div>
  );
}
