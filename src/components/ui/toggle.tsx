"use client";

import type { SwitchRootProps } from "@base-ui/react/switch";
import { Switch } from "@base-ui/react/switch";
import { forwardRef, useId } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/cn";

const toggleStyles = tv({
  slots: {
    container: "inline-flex items-center gap-4",
    labelGroup: "flex flex-col leading-tight",
    label: "font-mono text-[12px] uppercase tracking-[0.35em] text-secondary",
    description: "text-[11px] text-tertiary",
    root: "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center justify-start rounded-full border border-border bg-secondary p-1 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-green data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60 data-[checked]:border-accent-green data-[checked]:bg-accent-green data-[checked]:justify-end",
    thumb:
      "pointer-events-none block h-4 w-4 rounded-full bg-foreground-inverse shadow-[0_0_8px_rgba(0,0,0,0.45)] transition-transform duration-200",
  },
  variants: {
    size: {
      sm: {
        root: "h-5 w-10",
        thumb: "h-3.5 w-3.5",
      },
      md: {},
    },
    tone: {
      accent: {
        label: "text-accent-green",
      },
      neutral: {
        label: "text-secondary",
      },
    },
  },
  defaultVariants: {
    size: "md",
    tone: "accent",
  },
});

export type ToggleVariants = VariantProps<typeof toggleStyles>;

export interface ToggleProps
  extends Omit<SwitchRootProps, "children">,
    ToggleVariants {
  label?: string;
  description?: string;
  containerClassName?: string;
}

export const Toggle = forwardRef<HTMLElement, ToggleProps>(
  (
    {
      label,
      description,
      containerClassName,
      className,
      size,
      tone,
      ...rootProps
    },
    ref,
  ) => {
    const labelId = useId();
    const descriptionId = description ? `${labelId}-description` : undefined;

    const {
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      ...restRootProps
    } = rootProps as ToggleProps & {
      "aria-labelledby"?: string;
      "aria-describedby"?: string;
    };

    const labelledBy =
      [ariaLabelledBy, label ? labelId : undefined].filter(Boolean).join(" ") ||
      undefined;

    const describedBy =
      [ariaDescribedBy, description ? descriptionId : undefined]
        .filter(Boolean)
        .join(" ") || undefined;

    const styles = toggleStyles({ size, tone });
    const baseRootClass = styles.root();
    const resolvedRootClass: SwitchRootProps["className"] =
      typeof className === "function"
        ? (state) => cn(baseRootClass, className(state))
        : cn(baseRootClass, className);

    return (
      <div className={styles.container({ class: containerClassName })}>
        <Switch.Root
          ref={ref}
          {...restRootProps}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          className={resolvedRootClass}
        >
          <Switch.Thumb className={styles.thumb()} />
        </Switch.Root>
        {(label || description) && (
          <div className={styles.labelGroup()}>
            {label ? (
              <span id={labelId} className={styles.label()}>
                {label}
              </span>
            ) : null}
            {description ? (
              <span id={descriptionId} className={styles.description()}>
                {description}
              </span>
            ) : null}
          </div>
        )}
      </div>
    );
  },
);

Toggle.displayName = "Toggle";
