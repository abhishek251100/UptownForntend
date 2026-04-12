import { formatDate } from "@/lib/labels"

export function getFollowUpCue(iso, status) {
  if (!iso || status === "CLOSED") {
    return { label: "—", variant: "muted" }
  }
  const target = new Date(iso)
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  const day = new Date(target)
  day.setHours(0, 0, 0, 0)
  if (day < start) {
    return { label: `Overdue · ${formatDate(iso)}`, variant: "danger" }
  }
  if (day.getTime() === start.getTime()) {
    return { label: `Today · ${target.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`, variant: "warn" }
  }
  return { label: formatDate(iso), variant: "ok" }
}
