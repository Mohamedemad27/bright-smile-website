interface SmilixLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { width: 80, height: 32, fontSize: 18, curveY: 26 },
  md: { width: 130, height: 50, fontSize: 28, curveY: 42 },
  lg: { width: 180, height: 68, fontSize: 40, curveY: 58 },
} as const;

export function SmilixLogo({ size = "md", className = "" }: SmilixLogoProps) {
  const { width, height, fontSize, curveY } = sizeMap[size];

  // Smile curve control points
  const curveStartX = width * 0.25;
  const curveEndX = width * 0.75;
  const curveMidX = width * 0.5;
  const curvePeakY = curveY + 6;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Smilix"
    >
      <text
        x="50%"
        y={curveY - 8}
        textAnchor="middle"
        dominantBaseline="auto"
        className="fill-primary"
        style={{
          fontFamily: "'Comfortaa', cursive",
          fontSize,
          fontWeight: 700,
        }}
      >
        smilix
      </text>

      {/* Quadratic bezier smile curve */}
      <path
        d={`M ${curveStartX} ${curveY} Q ${curveMidX} ${curvePeakY} ${curveEndX} ${curveY}`}
        stroke="url(#smile-gradient)"
        strokeWidth={2.5}
        strokeLinecap="round"
        fill="none"
      />

      <defs>
        <linearGradient id="smile-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2768B3" />
          <stop offset="100%" stopColor="#1E6EF1" />
        </linearGradient>
      </defs>
    </svg>
  );
}
