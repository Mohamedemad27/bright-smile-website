import type { ReactNode } from "react";

interface GradientIconCircleProps {
  children: ReactNode;
  size?: number;
  className?: string;
}

export function GradientIconCircle({
  children,
  size = 48,
  className = "",
}: GradientIconCircleProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className={[
        "flex items-center justify-center rounded-full bg-gradient-primary text-white shrink-0",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
