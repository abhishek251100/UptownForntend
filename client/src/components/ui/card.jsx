import * as React from "react"
import { cn } from "@/lib/utils"

function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[#0F2040]/10 bg-white text-[#0F2040] shadow-sm",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col gap-1 p-6 pb-2", className)} {...props} />
}

function CardTitle({ className, ...props }) {
  return <h3 className={cn("text-lg font-semibold", className)} {...props} />
}

function CardDescription({ className, ...props }) {
  return <p className={cn("text-sm text-[#5c6478]", className)} {...props} />
}

function CardContent({ className, ...props }) {
  return <div className={cn("p-6 pt-2", className)} {...props} />
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent }
