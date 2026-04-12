import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/hooks/use-toast"
import { LeadDetailEdit } from "@/pages/leads/LeadDetailEdit"
import { LeadDetailInfoCard } from "@/pages/leads/LeadDetailInfoCard"
import { LeadDetailNotes } from "@/pages/leads/LeadDetailNotes"
import { LeadDetailStatus } from "@/pages/leads/LeadDetailStatus"
import { LeadActivityTimeline } from "@/pages/leads/LeadActivityTimeline"
import {
  useLeadDetailMutations,
  useLeadDetailPageData,
} from "@/pages/leads/leadDetail.page.data"

export default function LeadDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toast } = useToast()
  const [editing, setEditing] = useState(false)
  const { data: lead, isLoading, isError, error, refetch } = useLeadDetailPageData(id)
  const { updateLeadMut, updateStatusMut, addNoteMut } = useLeadDetailMutations(id)

  const busy =
    updateLeadMut.isPending || updateStatusMut.isPending || addNoteMut.isPending

  const onStatus = async (status) => {
    try {
      await updateStatusMut.mutateAsync({ status, changedBy: "crm-user" })
      toast({ title: "Status updated", variant: "success" })
    } catch (e) {
      console.error(e)
      toast({ title: "Update failed", description: e.message, variant: "destructive" })
    }
  }

  const onNote = async (content) => {
    try {
      await addNoteMut.mutateAsync({ content, createdBy: "crm-user" })
      toast({ title: "Note added", variant: "success" })
    } catch (e) {
      console.error(e)
      toast({ title: "Could not add note", description: e.message, variant: "destructive" })
    }
  }

  const onSaveEdit = async (payload) => {
    try {
      await updateLeadMut.mutateAsync(payload)
      toast({ title: "Lead updated", variant: "success" })
    } catch (e) {
      console.error(e)
      toast({ title: "Save failed", description: e.message, variant: "destructive" })
      throw new Error(e.message)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (isError) {
    console.error(error)
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-900">
        <p className="font-semibold">Could not load lead</p>
        <p className="mt-1 text-sm">{error?.message}</p>
        <div className="mt-4 flex gap-2">
          <Button type="button" onClick={() => refetch()}>
            Retry
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate("/app/leads")}>
            Back to leads
          </Button>
        </div>
      </div>
    )
  }

  if (!lead) return null

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="outline" size="sm" onClick={() => navigate("/app/leads")}>
          <ArrowLeft className="size-4" />
          Back to leads
        </Button>
        <Button type="button" variant="secondary" size="sm" onClick={() => setEditing(true)}>
          <Pencil className="size-4" />
          Edit lead
        </Button>
      </div>
      <LeadDetailEdit
        lead={lead}
        open={editing}
        onClose={() => setEditing(false)}
        onSave={onSaveEdit}
        saving={updateLeadMut.isPending}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <LeadDetailInfoCard lead={lead} />
        <LeadDetailStatus current={lead.status} disabled={busy} onChange={onStatus} />
      </div>
      <LeadActivityTimeline lead={lead} />
      <LeadDetailNotes disabled={busy} onAdd={onNote} />
    </div>
  )
}
