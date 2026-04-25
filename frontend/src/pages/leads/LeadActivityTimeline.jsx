import { useMemo } from "react"
import { GitBranch, MessageSquare, UserPlus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate, SOURCE_LABELS } from "@/lib/labels"

function buildItems(lead) {
  if (!lead) return []
  const rows = []
  rows.push({
    id: "created",
    icon: UserPlus,
    at: lead.createdAt,
    title: "Lead captured",
    detail: `Source: ${SOURCE_LABELS[lead.source] || lead.source}`,
  })
  for (const log of [...(lead.statusLogs || [])].sort(
    (a, b) => new Date(a.changedAt) - new Date(b.changedAt)
  )) {
    rows.push({
      id: `st-${log.id}`,
      icon: GitBranch,
      at: log.changedAt,
      title: "Status updated",
      detail: `${log.fromStatus.replace("_", " ")} → ${log.toStatus.replace("_", " ")} · ${log.changedBy}`,
    })
  }
  for (const n of [...(lead.notes || [])].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  )) {
    rows.push({
      id: `n-${n.id}`,
      icon: MessageSquare,
      at: n.createdAt,
      title: "Note",
      detail: `${n.createdBy}: ${n.content}`,
    })
  }
  return rows.sort((a, b) => new Date(b.at) - new Date(a.at))
}

export function LeadActivityTimeline({ lead }) {
  const items = useMemo(() => buildItems(lead), [lead])
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Activity & pipeline</CardTitle>
        <p className="text-xs font-normal text-[#5c6478]">
          One timeline — notes, status moves, and capture — so nothing slips between site visit and
          closure.
        </p>
      </CardHeader>
      <CardContent>
        <ul className="max-h-80 space-y-3 overflow-y-auto pr-1">
          {items.map((row) => (
            <li
              key={row.id}
              className="flex gap-3 rounded-lg border border-[#0F2040]/8 bg-[#FAF7F2] p-3 text-sm"
            >
              <row.icon className="mt-0.5 size-4 shrink-0 text-[#C9962A]" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#0F2040]">{row.title}</p>
                <p className="mt-0.5 break-words text-[#5c6478]">{row.detail}</p>
                <p className="mt-1 text-xs text-[#5c6478]/80">{formatDate(row.at)}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
