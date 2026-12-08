import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        default:
          "border border-[var(--ld-line)] bg-[var(--ld-card)] text-[var(--ld-fg)] shadow-[var(--ld-shadow-tactile)] hover:bg-[var(--ld-card-hover)]",
        primary:
          "border border-primary bg-primary text-primary-foreground font-semibold shadow-sm hover:brightness-105",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "border border-[var(--ld-line)] bg-transparent text-[var(--ld-fg)] hover:bg-[var(--ld-card-hover)]",
        ghost:
          "bg-transparent text-[var(--ld-muted)] hover:bg-[var(--ld-card-hover)] hover:text-[var(--ld-fg)]",
        destructive:
          "border border-[var(--ld-danger)]/40 bg-[var(--ld-danger)]/10 text-[var(--ld-danger)] hover:bg-[var(--ld-danger)] hover:text-white",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-lg",
        md: "h-9 px-3.5 text-[13px]",
        lg: "h-11 px-5 text-sm",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
