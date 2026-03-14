import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const statusBadgeStyles = tv({
  slots: {
    badge:
      "inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.35em]",
    dot: "h-2 w-2 rounded-full",
  },
  variants: {
    tone: {
      critical: {
        badge: "bg-transparent text-accent-red",
        dot: "bg-accent-red",
      },
      warning: {
        badge: "bg-transparent text-accent-amber",
        dot: "bg-accent-amber",
      },
      good: {
        badge: "bg-transparent text-accent-green",
        dot: "bg-accent-green",
      },
      verdict: {
        badge: "bg-transparent text-accent-red",
        dot: "bg-accent-red",
      },
    },
  },
  defaultVariants: {
    tone: "good",
  },
});

export type StatusBadgeVariants = VariantProps<typeof statusBadgeStyles>;

export interface StatusBadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    StatusBadgeVariants {
  showDot?: boolean;
}

export const StatusBadge = forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ tone, showDot = true, className, children, ...props }, ref) => {
    const styles = statusBadgeStyles({ tone });

    return (
      <div ref={ref} className={styles.badge({ class: className })} {...props}>
        {showDot ? <span aria-hidden="true" className={styles.dot()} /> : null}
        <span className="truncate">{children}</span>
      </div>
    );
  },
);

StatusBadge.displayName = "StatusBadge";
