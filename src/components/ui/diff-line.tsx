import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const diffLineStyles = tv({
  slots: {
    container:
      "flex items-center gap-4 rounded px-4 py-2 font-mono text-[13px]",
    prefix: "text-sm font-semibold",
    code: "flex-1 text-left text-secondary",
    lineNumber: "text-xs text-tertiary",
  },
  variants: {
    variant: {
      added: {
        container: "bg-[#0a1a0f]",
        prefix: "text-accent-green",
        code: "text-primary",
      },
      removed: {
        container: "bg-[#1a0a0a]",
        prefix: "text-accent-red",
      },
      context: {
        container: "bg-transparent",
        prefix: "text-tertiary",
      },
    },
  },
  defaultVariants: {
    variant: "context",
  },
});

export type DiffLineVariants = VariantProps<typeof diffLineStyles>;

export interface DiffLineProps
  extends HTMLAttributes<HTMLDivElement>,
    DiffLineVariants {
  lineNumber?: number | string;
  prefix?: string;
}

export const DiffLine = forwardRef<HTMLDivElement, DiffLineProps>(
  ({ variant, prefix, lineNumber, className, children, ...props }, ref) => {
    const styles = diffLineStyles({ variant });

    const computedPrefix =
      prefix ?? (variant === "added" ? "+" : variant === "removed" ? "-" : "");

    return (
      <div
        ref={ref}
        className={styles.container({ class: className })}
        {...props}
      >
        {computedPrefix ? (
          <span aria-hidden="true" className={styles.prefix()}>
            {computedPrefix}
          </span>
        ) : null}
        {lineNumber !== undefined ? (
          <span className={styles.lineNumber()}>{lineNumber}</span>
        ) : null}
        <code className={styles.code()}>{children}</code>
      </div>
    );
  },
);

DiffLine.displayName = "DiffLine";
