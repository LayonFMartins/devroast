"use client";

import type { ButtonHTMLAttributes } from "react";
import { forwardRef } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const buttonVariants = tv({
  base: "inline-flex items-center justify-center gap-2 border border-transparent rounded-none bg-transparent px-6 py-2.5 font-mono text-[13px] font-medium text-foreground-inverse transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-green disabled:pointer-events-none disabled:opacity-60",
  variants: {
    variant: {
      primary: "bg-accent-green text-foreground-inverse hover:brightness-95",
      secondary:
        "border-border bg-secondary text-foreground hover:bg-secondary-hover",
      outline:
        "border-border bg-transparent text-foreground hover:bg-outline-hover",
      ghost: "bg-transparent text-foreground hover:bg-ghost-hover",
      danger: "bg-danger text-white hover:bg-danger-hover",
      link: "bg-transparent px-0 py-0 text-accent-green underline-offset-4 hover:underline",
    },
    size: {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-2.5 text-[13px]",
      lg: "px-8 py-[14px] text-base",
      icon: "h-11 w-11 p-0",
    },
    fullWidth: {
      true: "w-full",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariants {
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      isLoading = false,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={buttonVariants({
          variant,
          size,
          fullWidth,
          class: className,
        })}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        <span className="flex items-center justify-center gap-2">
          {isLoading && (
            <>
              <span className="sr-only">Carregando…</span>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
              />
            </>
          )}
          {children}
        </span>
      </button>
    );
  },
);

Button.displayName = "Button";
