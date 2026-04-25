import { useRef } from "react"
import { Link } from "react-router-dom"
import { Download, FileUp, FileDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const selectClass =
  "h-9 w-full rounded-lg border border-[#0F2040]/12 bg-white px-2.5 text-sm text-[#0F2040] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9962A]/50"

export function LeadsToolbar({
  search,
  onSearchChange,
  source,
  onSourceChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  followUp,
  onFollowUpChange,
  sort,
  onSortChange,
  onDownloadTemplate,
  onExportCsv,
  onImportFile,
  exportBusy,
  importBusy,
}) {
  const fileRef = useRef(null)

  return (
    <div className="space-y-3 rounded-xl border border-[#0F2040]/10 bg-white p-4 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="space-y-1.5 sm:col-span-2 lg:col-span-4">
          <Label htmlFor="search" className="text-xs">
            Search
          </Label>
          <Input
            id="search"
            placeholder="Name or phone"
            className="h-9"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="space-y-1.5 lg:col-span-2">
          <Label htmlFor="source" className="text-xs">
            Source
          </Label>
          <select
            id="source"
            className={selectClass}
            value={source}
            onChange={(e) => onSourceChange(e.target.value)}
          >
            <option value="">All</option>
            <option value="FACEBOOK">Facebook</option>
            <option value="GOOGLE">Google</option>
            <option value="INSTAGRAM">Instagram</option>
            <option value="REFERRAL">Referral</option>
            <option value="WALKIN">Walk-in</option>
            <option value="WEBSITE">Website</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
        <div className="space-y-1.5 lg:col-span-2">
          <Label htmlFor="status" className="text-xs">
            Status
          </Label>
          <select
            id="status"
            className={selectClass}
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="">All</option>
            <option value="NEW">New</option>
            <option value="CONTACTED">Contacted</option>
            <option value="SITE_VISIT">Site visit</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>
        <div className="space-y-1.5 lg:col-span-2">
          <Label htmlFor="priority" className="text-xs">
            Priority
          </Label>
          <select
            id="priority"
            className={selectClass}
            value={priority}
            onChange={(e) => onPriorityChange(e.target.value)}
          >
            <option value="">All</option>
            <option value="NORMAL">Standard</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>
        <div className="space-y-1.5 lg:col-span-2">
          <Label htmlFor="followUp" className="text-xs">
            Follow-up
          </Label>
          <select
            id="followUp"
            className={selectClass}
            value={followUp}
            onChange={(e) => onFollowUpChange(e.target.value)}
          >
            <option value="">Any</option>
            <option value="overdue">Overdue</option>
            <option value="today">Due today</option>
            <option value="week">Next 7 days</option>
          </select>
        </div>
        <div className="flex flex-col gap-2 lg:col-span-12 lg:flex-row lg:flex-wrap lg:items-end lg:justify-end">
          <div className="min-w-0 flex-1 space-y-1.5 lg:max-w-xs lg:flex-initial">
            <Label htmlFor="sort" className="text-xs">
              Sort
            </Label>
            <select
              id="sort"
              className={selectClass}
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="date_desc">Newest first</option>
              <option value="date_asc">Oldest first</option>
              <option value="followup_asc">Next follow-up (soonest)</option>
              <option value="followup_desc">Follow-up (latest)</option>
              <option value="budget_desc">Budget high → low</option>
              <option value="budget_asc">Budget low → high</option>
            </select>
          </div>
          <div className="flex flex-wrap items-end gap-2">
            <input
              ref={fileRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0]
                e.target.value = ""
                if (f) onImportFile?.(f)
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 border-[#0F2040]/15 text-[#0F2040]"
              onClick={() => onDownloadTemplate?.()}
            >
              <FileDown className="mr-1.5 size-3.5" />
              CSV template
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 border-[#0F2040]/15 text-[#0F2040]"
              disabled={exportBusy}
              onClick={() => onExportCsv?.()}
            >
              <Download className="mr-1.5 size-3.5" />
              Export CSV
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 border-[#0F2040]/15 text-[#0F2040]"
              disabled={importBusy}
              onClick={() => fileRef.current?.click()}
            >
              <FileUp className="mr-1.5 size-3.5" />
              Import CSV
            </Button>
            <Button asChild size="sm" className="h-9 shrink-0">
              <Link to="/app/leads/new">Add lead</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
