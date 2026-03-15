import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { label, error, options, placeholder, className = "", id, ...rest },
    ref,
  ) {
    const selectId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium text-text-primary font-heading"
          >
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={[
              "w-full h-[52px] rounded-2xl border bg-surface text-text-primary",
              "appearance-none ps-4 pe-12",
              "transition-colors duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
              error
                ? "border-danger focus:ring-danger/30 focus:border-danger"
                : "border-border-default",
              className,
            ]
              .filter(Boolean)
              .join(" ")}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={20}
            className="absolute end-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
        </div>

        {error && (
          <p className="text-sm text-danger ps-1" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
);
