import * as React from "react"
import { cn } from "@/lib/utils"

const Input = React.forwardRef(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-10 w-full rounded-lg border border-[#0F2040]/15 bg-white px-3 py-2 text-sm text-[#0F2040] shadow-sm transition-colors",
      "placeholder:text-[#5c6478] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9962A]/50",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
))
Input.displayName = "Input"

export { Input }
