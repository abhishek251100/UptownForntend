import { Badge } from "@/components/ui/badge"

const map = {
  NEW: "teal",
  CONTACTED: "amber",
  SITE_VISIT: "indigo",
  CLOSED: "green",
}

const labels = {
  NEW: "New",
  CONTACTED: "Contacted",
  SITE_VISIT: "Site Visit",
  CLOSED: "Closed",
}

export function StatusBadge({ status }) {
  const variant = map[status] || "secondary"
  return <Badge variant={variant}>{labels[status] || status}</Badge>
}
