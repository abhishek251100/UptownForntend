import { Badge } from "@/components/ui/badge"
import { PRIORITY_LABELS } from "@/lib/labels"

const map = {
  NORMAL: "outline",
  HIGH: "amber",
  URGENT: "destructive",
}

export function PriorityBadge({ priority }) {
  const variant = map[priority] || "outline"
  return (
    <Badge variant={variant} className="font-semibold">
      {PRIORITY_LABELS[priority] || priority}
    </Badge>
  )
}
