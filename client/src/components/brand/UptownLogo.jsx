import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

/** Wordmark inspired by UpTown Spaces — https://www.uptownspaces.in/ */
export function UptownLogo({ className, to, compact = false, inverse = false }) {
  const inner = (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-[#C9962A]">
        UpTown
      </span>
      <span
        className={cn(
          "font-bold tracking-tight",
          inverse ? "text-white" : "text-[#0F2040]",
          compact ? "text-base" : "text-lg md:text-xl"
        )}
      >
        SPACES
      </span>
      {!compact && (
        <span
          className={cn(
            "mt-0.5 text-[0.6rem] font-medium uppercase tracking-widest",
            inverse ? "text-white/55" : "text-[#5c6478]"
          )}
        >
          Handpicked addresses
        </span>
      )}
    </span>
  )
  if (to) {
    return (
      <Link
        to={to}
        className="inline-block rounded outline-none focus-visible:ring-2 focus-visible:ring-[#C9962A]"
      >
        {inner}
      </Link>
    )
  }
  return inner
}
