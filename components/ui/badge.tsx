import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-purple-500/30 bg-purple-500/10 text-purple-300",
        cosmic: "border-violet-500/40 bg-violet-500/15 text-violet-300",
        cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
        pink: "border-pink-500/30 bg-pink-500/10 text-pink-300",
        gold: "border-amber-500/30 bg-amber-500/10 text-amber-300",
        fire: "border-orange-500/30 bg-orange-500/10 text-orange-300",
        earth: "border-green-500/30 bg-green-500/10 text-green-300",
        water: "border-blue-500/30 bg-blue-500/10 text-blue-300",
        air: "border-yellow-500/30 bg-yellow-500/10 text-yellow-300",
        outline: "border-white/20 text-white/70",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
