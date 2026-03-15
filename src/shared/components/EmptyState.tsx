import type { ReactNode } from "react";
import { Button } from "@/shared/ui/Button";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={[
        "flex flex-col items-center justify-center gap-4 py-16 text-center",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted text-muted-foreground">
        {icon}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-base font-semibold font-heading text-text-primary">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-text-secondary max-w-xs">{description}</p>
        )}
      </div>

      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
