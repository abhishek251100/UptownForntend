import * as React from "react"
import { cn } from "@/lib/utils"

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-[100px] w-full rounded-lg border border-[#0F2040]/15 bg-white px-3 py-2 text-sm text-[#0F2040]",
      "placeholder:text-[#5c6478] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9962A]/50",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
))
Textarea.displayName = "Textarea"

export { Textarea }
