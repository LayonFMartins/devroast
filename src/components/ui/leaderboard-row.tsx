import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const leaderboardRowStyles = tv({
  base: "grid grid-cols-[40px_80px_minmax(0,1fr)_100px] items-center gap-6 border-b border-border",
  variants: {
    density: {
      default: "py-4",
      compact: "py-3",
    },
  },
  defaultVariants: {
    density: "default",
  },
});

const scoreTone = {
  default: "text-primary",
  good: "text-accent-green",
  warning: "text-accent-amber",
  critical: "text-accent-red",
} as const;

export type LeaderboardRowVariants = VariantProps<typeof leaderboardRowStyles>;

export interface LeaderboardRowProps
  extends HTMLAttributes<HTMLDivElement>,
    LeaderboardRowVariants {
  rank: string | number;
  score: string;
  scoreTone?: keyof typeof scoreTone;
  codeExcerpt: string;
  language: string;
  meta?: string;
}

export const LeaderboardRow = forwardRef<HTMLDivElement, LeaderboardRowProps>(
  (
    {
      rank,
      score,
      scoreTone: tone = "default",
      codeExcerpt,
      language,
      meta,
      density,
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={leaderboardRowStyles({ density, class: className })}
        {...props}
      >
        <span className="text-xs uppercase tracking-[0.35em] text-tertiary">
          #{rank}
        </span>
        <span
          className={`font-mono text-base font-semibold ${scoreTone[tone]}`}
        >
          {score}
        </span>
        <div className="space-y-1">
          <p className="line-clamp-2 font-mono text-[13px] text-secondary">
            {codeExcerpt}
          </p>
          {meta ? (
            <span className="text-xs uppercase tracking-[0.35em] text-tertiary">
              {meta}
            </span>
          ) : null}
        </div>
        <span className="text-xs font-mono uppercase tracking-[0.35em] text-secondary">
          {language}
        </span>
      </div>
    );
  },
);

LeaderboardRow.displayName = "LeaderboardRow";
