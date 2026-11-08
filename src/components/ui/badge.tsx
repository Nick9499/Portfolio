import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-zinc-800 text-zinc-100 hover:bg-zinc-700",
        secondary:
          "border-transparent bg-zinc-800/80 text-zinc-300 hover:bg-zinc-800",
        destructive:
          "border-transparent bg-red-900/60 text-red-200 hover:bg-red-900/80",
        outline: "text-zinc-300 border-zinc-800 hover:bg-zinc-900",
        accent: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
        amber: "border-amber-500/30 bg-amber-500/10 text-amber-300",
        cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
