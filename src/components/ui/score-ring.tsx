import type { HTMLAttributes } from "react";
import { forwardRef, useId } from "react";
import { cn } from "@/lib/cn";

interface GradientStop {
  color: string;
  offset: number;
}

export interface ScoreRingProps extends HTMLAttributes<HTMLDivElement> {
  score: number;
  max?: number;
  label?: string;
  size?: number;
  gradientStops?: GradientStop[];
}

const defaultStops: GradientStop[] = [
  { color: "#1af08d", offset: 0 },
  { color: "#ffc066", offset: 0.7 },
  { color: "transparent", offset: 1 },
];

export const ScoreRing = forwardRef<HTMLDivElement, ScoreRingProps>(
  (
    {
      score,
      max = 5,
      label = "score",
      size = 180,
      gradientStops = defaultStops,
      className,
      ...props
    },
    ref,
  ) => {
    const normalized = Math.max(0, Math.min(score / max, 1));
    const radius = (size - 16) / 2;
    const circumference = 2 * Math.PI * radius;
    const dash = circumference * normalized;
    const offset = circumference - dash;

    const uniqueId = useId();
    const gradientId = `ring-gradient-${uniqueId}`;

    return (
      <div
        ref={ref}
        className={cn("relative flex flex-col items-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0"
          role="img"
          aria-hidden="true"
        >
          <title>{`${label}: ${score.toFixed(1)} de ${max}`}</title>
          <defs>
            <linearGradient
              id={gradientId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
              gradientUnits="objectBoundingBox"
            >
              {gradientStops.map((stop) => (
                <stop
                  key={`${stop.color}-${stop.offset}`}
                  offset={`${stop.offset * 100}%`}
                  stopColor={stop.color}
                />
              ))}
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="var(--color-border)"
            strokeWidth={4}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={`url(#${gradientId})`}
            strokeWidth={4}
            strokeDasharray={`${dash} ${circumference}`}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 text-center">
          <p className="font-mono text-4xl font-semibold text-primary">
            {score.toFixed(1)}
          </p>
          <span className="font-mono text-xs uppercase tracking-[0.35em] text-tertiary">
            {label}
          </span>
        </div>
      </div>
    );
  },
);

ScoreRing.displayName = "ScoreRing";
