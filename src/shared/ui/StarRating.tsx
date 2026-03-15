import { Star } from "lucide-react";

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  size?: number;
  className?: string;
}

export function StarRating({
  value,
  onChange,
  size = 20,
  className = "",
}: StarRatingProps) {
  const interactive = onChange != null;

  return (
    <div
      className={["inline-flex items-center gap-0.5", className]
        .filter(Boolean)
        .join(" ")}
      role={interactive ? "radiogroup" : undefined}
      aria-label="Star rating"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= value;
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => onChange?.(star)}
            role={interactive ? "radio" : undefined}
            aria-checked={interactive ? filled : undefined}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            className={[
              "transition-colors duration-150",
              interactive
                ? "cursor-pointer hover:scale-110 active:scale-95"
                : "cursor-default",
              "disabled:opacity-100",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded-sm",
            ].join(" ")}
          >
            <Star
              size={size}
              className={
                filled
                  ? "fill-warning text-warning"
                  : "fill-none text-gray-300"
              }
            />
          </button>
        );
      })}
    </div>
  );
}
