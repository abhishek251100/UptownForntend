import { useQuery } from "@tanstack/react-query"
import { fetchLeads } from "@/api/leads"

export const leadsListQueryKey = (params) => ["leads", "list", params]

export function useLeadsPageData(params) {
  return useQuery({
    queryKey: leadsListQueryKey(params),
    queryFn: () => fetchLeads(params),
    placeholderData: (prev) => prev,
  })
}
