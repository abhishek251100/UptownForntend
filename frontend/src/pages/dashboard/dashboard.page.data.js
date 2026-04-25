import { useQuery } from "@tanstack/react-query"
import { fetchDashboard } from "@/api/leads"

export const dashboardQueryKey = ["dashboard"]

export function useDashboardPageData() {
  return useQuery({
    queryKey: dashboardQueryKey,
    queryFn: fetchDashboard,
  })
}
