import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11.5px] font-medium whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[var(--ld-soft-line)] bg-[var(--ld-panel)] text-[var(--ld-muted)]",
        lime:
          "border-[var(--ld-brand)]/35 bg-[var(--ld-brand-soft)] text-[var(--ld-brand-text)]",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground",
        outline:
          "border-[var(--ld-line)] bg-transparent text-[var(--ld-fg)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
