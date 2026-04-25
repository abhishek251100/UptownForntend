import { StatusBadge } from "@/components/StatusBadge"
import { PriorityBadge } from "@/components/PriorityBadge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { getFollowUpCue } from "@/lib/followUp"
import { formatDate, formatMoneyLakhs, PROPERTY_LABELS, SOURCE_LABELS } from "@/lib/labels"

export function LeadDetailInfoCard({ lead }) {
  const cue = getFollowUpCue(lead.followUpAt, lead.status)
  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-2">
        <CardTitle className="text-xl">{lead.name}</CardTitle>
        <PriorityBadge priority={lead.priority || "NORMAL"} />
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2 rounded-lg border border-[#C9962A]/25 bg-[#FAF7F2] px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5c6478]">
            Next follow-up
          </p>
          <p
            className={cn(
              "mt-1 text-base font-semibold text-[#0F2040]",
              cue.variant === "danger" && "text-red-600",
              cue.variant === "warn" && "text-amber-700"
            )}
          >
            {cue.label}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-[#5c6478]">Phone</p>
          <p className="text-sm text-[#0F2040]">{lead.phone}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-[#5c6478]">Email</p>
          <p className="text-sm text-[#0F2040]">{lead.email}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-[#5c6478]">Budget</p>
          <p className="text-sm text-[#0F2040]">{formatMoneyLakhs(lead.budget)}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-[#5c6478]">Location</p>
          <p className="text-sm text-[#0F2040]">{lead.location}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-[#5c6478]">Property</p>
          <p className="text-sm text-[#0F2040]">
            {PROPERTY_LABELS[lead.propertyType] || lead.propertyType}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-[#5c6478]">Source</p>
          <p className="text-sm text-[#0F2040]">{SOURCE_LABELS[lead.source] || lead.source}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-[#5c6478]">Status</p>
          <div className="mt-1">
            <StatusBadge status={lead.status} />
          </div>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-[#5c6478]">Created</p>
          <p className="text-sm text-[#0F2040]">{formatDate(lead.createdAt)}</p>
        </div>
      </CardContent>
    </Card>
  )
}
