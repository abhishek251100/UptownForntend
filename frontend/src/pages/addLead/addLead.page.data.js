import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createLead } from "@/api/leads"
import { dashboardQueryKey } from "@/pages/dashboard/dashboard.page.data"

export function useCreateLeadMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createLead,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leads", "list"] })
      qc.invalidateQueries({ queryKey: dashboardQueryKey })
    },
  })
}
