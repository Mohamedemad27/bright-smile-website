interface SectionTitleProps {
  children: string;
  className?: string;
}

export function SectionTitle({ children, className = "" }: SectionTitleProps) {
  return (
    <h3
      className={[
        "text-xs font-semibold uppercase tracking-widest text-primary",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </h3>
  );
}
