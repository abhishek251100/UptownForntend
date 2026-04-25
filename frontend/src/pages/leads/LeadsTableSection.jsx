import { useNavigate } from "react-router-dom"
import { StatusBadge } from "@/components/StatusBadge"
import { PriorityBadge } from "@/components/PriorityBadge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { getFollowUpCue } from "@/lib/followUp"
import { formatDate, formatMoneyLakhs, SOURCE_LABELS } from "@/lib/labels"

export function LeadsTableSection({ rows, loading, meta, onPageChange }) {
  const navigate = useNavigate()

  if (loading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-12 w-full rounded-lg" />
      </div>
    )
  }

  return (
    <div className="space-y-4 overflow-x-auto rounded-xl border border-[#0F2040]/10 bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Budget</TableHead>
            <TableHead>Next follow-up</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows?.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="text-center text-[#5c6478]">
                No leads match your filters.
              </TableCell>
            </TableRow>
          ) : (
            rows.map((lead) => {
              const cue = getFollowUpCue(lead.followUpAt, lead.status)
              return (
                <TableRow
                  key={lead.id}
                  className="cursor-pointer"
                  onClick={() => navigate(`/app/leads/${lead.id}`)}
                >
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell>
                    <div className="text-sm">{lead.phone}</div>
                    <div className="text-xs text-[#5c6478]">{lead.email}</div>
                  </TableCell>
                  <TableCell>{formatMoneyLakhs(lead.budget)}</TableCell>
                  <TableCell
                    className={cn(
                      "max-w-[140px] text-sm",
                      cue.variant === "danger" && "font-semibold text-red-600",
                      cue.variant === "warn" && "font-medium text-amber-700"
                    )}
                  >
                    {cue.label}
                  </TableCell>
                  <TableCell>
                    <PriorityBadge priority={lead.priority || "NORMAL"} />
                  </TableCell>
                  <TableCell className="text-sm">{SOURCE_LABELS[lead.source] || lead.source}</TableCell>
                  <TableCell>
                    <StatusBadge status={lead.status} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm">{formatDate(lead.createdAt)}</TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <Button variant="outline" size="sm" onClick={() => navigate(`/app/leads/${lead.id}`)}>
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-[#0F2040]/8 px-4 py-3 text-sm text-[#5c6478]">
          <span>
            Page {meta.page} of {meta.totalPages} ({meta.total} total)
          </span>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={meta.page <= 1}
              onClick={() => onPageChange(meta.page - 1)}
            >
              Previous
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={meta.page >= meta.totalPages}
              onClick={() => onPageChange(meta.page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
