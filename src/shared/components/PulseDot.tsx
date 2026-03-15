interface PulseDotProps {
  size?: number;
  className?: string;
}

export function PulseDot({ size = 8, className = "" }: PulseDotProps) {
  return (
    <span
      style={{ width: size, height: size }}
      className={[
        "inline-block rounded-full bg-primary animate-pulse-dot",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    />
  );
}
