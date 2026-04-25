import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  addNote,
  fetchLeadById,
  updateLead,
  updateLeadStatus,
} from "@/api/leads"
import { dashboardQueryKey } from "@/pages/dashboard/dashboard.page.data"
import { leadsListQueryKey } from "@/pages/leads/leads.page.data"

export const leadDetailQueryKey = (id) => ["leads", "detail", id]

export function useLeadDetailPageData(id) {
  return useQuery({
    queryKey: leadDetailQueryKey(id),
    queryFn: () => fetchLeadById(id),
    enabled: Boolean(id),
  })
}

export function useLeadDetailMutations(id) {
  const qc = useQueryClient()
  const invalidateLists = () => {
    qc.invalidateQueries({ queryKey: ["leads", "list"] })
    qc.invalidateQueries({ queryKey: dashboardQueryKey })
  }

  const updateLeadMut = useMutation({
    mutationFn: (payload) => updateLead(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: leadDetailQueryKey(id) })
      invalidateLists()
    },
  })

  const updateStatusMut = useMutation({
    mutationFn: (payload) => updateLeadStatus(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: leadDetailQueryKey(id) })
      invalidateLists()
    },
  })

  const addNoteMut = useMutation({
    mutationFn: (payload) => addNote(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: leadDetailQueryKey(id) })
    },
  })

  return { updateLeadMut, updateStatusMut, addNoteMut }
}
