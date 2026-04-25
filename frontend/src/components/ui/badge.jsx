import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#0F2040] text-[#FAF7F2]",
        secondary: "border-transparent bg-[#C9962A]/20 text-[#0F2040]",
        outline: "border-[#0F2040]/20 text-[#0F2040]",
        teal: "border-transparent bg-teal-100 text-teal-900",
        amber: "border-transparent bg-amber-100 text-amber-900",
        indigo: "border-transparent bg-indigo-100 text-indigo-900",
        green: "border-transparent bg-green-100 text-green-900",
        destructive: "border-transparent bg-red-100 text-red-900",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
