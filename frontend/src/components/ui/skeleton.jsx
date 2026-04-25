import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-[#0F2040]/10", className)}
      {...props}
    />
  )
}

export { Skeleton }
