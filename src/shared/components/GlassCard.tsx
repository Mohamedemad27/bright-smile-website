import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: string;
}

export function GlassCard({
  children,
  padding = "p-6",
  className = "",
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={[
        "rounded-2xl shadow-glass",
        "bg-white/85 dark:bg-surface/85",
        "backdrop-blur-[12px] backdrop-saturate-[180%]",
        "border border-white/30 dark:border-border-default/40",
        padding,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
