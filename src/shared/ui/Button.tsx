import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LoadingSpinner } from "@/shared/components/LoadingSpinner";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-primary text-white shadow-button hover:brightness-110 active:brightness-95",
  secondary:
    "border-2 border-primary text-primary bg-transparent hover:bg-primary-50 active:bg-primary-100",
  danger:
    "bg-danger text-white hover:brightness-110 active:brightness-95",
  ghost:
    "bg-transparent text-text-primary hover:bg-muted active:bg-gray-200",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-[52px] px-6 text-base gap-2",
  lg: "h-14 px-8 text-lg gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      disabled={isDisabled}
      className={[
        "inline-flex items-center justify-center rounded-xl font-semibold font-heading",
        "transition-all duration-200 cursor-pointer",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {loading ? (
        <LoadingSpinner
          size={size === "sm" ? 16 : size === "lg" ? 24 : 20}
          className="text-current"
        />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
