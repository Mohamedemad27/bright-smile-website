import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { Check } from "lucide-react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ label, error, className = "", id, ...rest }, ref) {
    const inputId =
      id ??
      (typeof label === "string"
        ? label.toLowerCase().replace(/\s+/g, "-")
        : undefined);

    return (
      <div className="flex flex-col gap-1">
        <label
          htmlFor={inputId}
          className={[
            "inline-flex items-center gap-3 cursor-pointer select-none group",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {/* Use group/has-[:checked] so children can react to the checked state */}
          <span className="relative flex items-center justify-center group/check has-[:checked]:*:first:bg-primary">
            <input
              ref={ref}
              id={inputId}
              type="checkbox"
              className="peer sr-only"
              {...rest}
            />

            {/* Box */}
            <span
              className={[
                "flex items-center justify-center w-5 h-5 rounded-md border-2 transition-all duration-200",
                "peer-checked:bg-primary peer-checked:border-primary",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-primary/30",
                error
                  ? "border-danger"
                  : "border-gray-300 group-hover:border-primary",
              ].join(" ")}
            />

            {/* Check icon overlaid on top */}
            <Check
              size={14}
              strokeWidth={3}
              className="absolute text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-150 pointer-events-none"
            />
          </span>

          {label && (
            <span className="text-sm text-text-primary">{label}</span>
          )}
        </label>

        {error && (
          <p className="text-sm text-danger ps-8" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
);
