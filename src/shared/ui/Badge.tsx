import type { ReactNode } from "react";

type BadgeVariant =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  pending:
    "bg-warning/15 text-warning border-warning/25",
  confirmed:
    "bg-accent/15 text-accent border-accent/25",
  completed:
    "bg-success/15 text-success border-success/25",
  cancelled:
    "bg-danger/15 text-danger border-danger/25",
  default:
    "bg-gray-100 text-gray-500 border-gray-200",
};

export function Badge({
  variant = "default",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border",
        "whitespace-nowrap",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
