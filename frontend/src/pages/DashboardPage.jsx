import { useMemo } from "react"
import { useDashboardPageData } from "@/pages/dashboard/dashboard.page.data"
import { DashboardCharts } from "@/pages/dashboard/DashboardCharts"
import { DashboardStats } from "@/pages/dashboard/DashboardStats"
import { Skeleton } from "@/components/ui/skeleton"

function countStatus(dist, status) {
  return dist?.find((s) => s.status === status)?.count ?? 0
}

export default function DashboardPage() {
  const { data, isLoading, isError, error, refetch } = useDashboardPageData()

  const siteVisits = useMemo(
    () => countStatus(data?.statusDistribution, "SITE_VISIT"),
    [data]
  )
  const closed = useMemo(() => countStatus(data?.statusDistribution, "CLOSED"), [data])

  if (isError) {
    console.error(error)
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-900">
        <p className="font-semibold">Could not load dashboard</p>
        <p className="mt-1 text-sm">{error?.message}</p>
        <button
          type="button"
          className="mt-4 rounded-lg bg-[#0F2040] px-4 py-2 text-sm text-white"
          onClick={() => refetch()}
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F2040]">Command center</h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#5c6478]">
          Pipeline health and <span className="font-medium text-[#0F2040]">today&apos;s follow-ups</span>{" "}
          in one view — built for busy sales teams (see also{" "}
          <a
            className="font-medium text-[#C9962A] underline-offset-2 hover:underline"
            href="https://www.uptownspaces.in/"
            target="_blank"
            rel="noreferrer"
          >
            uptownspaces.in
          </a>
          ).
        </p>
      </div>
      <DashboardStats
        loading={isLoading}
        totalLeads={data?.totalLeads}
        conversionRate={data?.conversionRate}
        siteVisits={siteVisits}
        closed={closed}
        followUpsDueToday={data?.followUpsDueToday}
        overdueFollowUps={data?.overdueFollowUps}
        hotLeads={data?.hotLeads}
      />
      {isLoading ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-[340px] w-full rounded-xl" />
          <Skeleton className="h-[340px] w-full rounded-xl" />
        </div>
      ) : (
        <DashboardCharts
          leadsBySource={data?.leadsBySource}
          statusDistribution={data?.statusDistribution}
        />
      )}
    </div>
  )
}
