import type { HTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const analysisCardStyles = tv({
  slots: {
    root: "w-full max-w-[480px] border border-border rounded-none bg-transparent p-5 text-left",
    badgeRow:
      "flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.35em]",
    badgeDot: "h-2 w-2 rounded-full",
    title: "font-mono text-[13px] text-primary",
    description: "mt-2 font-mono text-[12px] leading-6 text-secondary",
  },
  variants: {
    tone: {
      critical: {
        badgeRow: "text-accent-red",
        badgeDot: "bg-accent-red",
      },
      warning: {
        badgeRow: "text-accent-amber",
        badgeDot: "bg-accent-amber",
      },
      good: {
        badgeRow: "text-accent-green",
        badgeDot: "bg-accent-green",
      },
    },
  },
  defaultVariants: {
    tone: "critical",
  },
});

export type AnalysisCardVariants = VariantProps<typeof analysisCardStyles>;

export interface AnalysisCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "prefix">,
    AnalysisCardVariants {
  badgeLabel: string;
  title: string;
  description: string;
  prefix?: ReactNode;
}

export const AnalysisCard = forwardRef<HTMLDivElement, AnalysisCardProps>(
  (
    { badgeLabel, title, description, prefix, tone, className, ...props },
    ref,
  ) => {
    const styles = analysisCardStyles({ tone });

    return (
      <div ref={ref} className={styles.root({ class: className })} {...props}>
        <div className={styles.badgeRow()}>
          <span className={styles.badgeDot()} aria-hidden="true" />
          <span>{badgeLabel}</span>
        </div>
        <div className="mt-3 flex items-start gap-2">
          {prefix ?? null}
          <div>
            <p className={styles.title()}>{title}</p>
            <p className={styles.description()}>{description}</p>
          </div>
        </div>
      </div>
    );
  },
);

AnalysisCard.displayName = "AnalysisCard";
