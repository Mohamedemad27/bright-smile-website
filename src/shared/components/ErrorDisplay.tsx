import { AlertCircle } from "lucide-react";
import { Button } from "@/shared/ui/Button";

interface ErrorDisplayProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorDisplay({
  message = "Something went wrong. Please try again.",
  onRetry,
  className = "",
}: ErrorDisplayProps) {
  return (
    <div
      className={[
        "flex flex-col items-center justify-center gap-4 py-12 text-center",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-danger/10">
        <AlertCircle size={28} className="text-danger" />
      </div>

      <p className="text-text-secondary text-sm max-w-xs">{message}</p>

      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
