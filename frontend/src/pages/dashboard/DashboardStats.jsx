import {
  AlarmClock,
  CheckCircle,
  Flame,
  LayoutDashboard,
  MapPin,
  Percent,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

function StatCard({ title, value, icon: Icon, loading, highlight }) {
  return (
    <Card className={highlight ? "border-[#C9962A]/40 shadow-sm ring-1 ring-[#C9962A]/15" : ""}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xs font-medium text-[#5c6478] sm:text-sm">{title}</CardTitle>
        <Icon className="size-4 shrink-0 text-[#C9962A]" />
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-16" />
        ) : (
          <p className="text-xl font-bold tabular-nums text-[#0F2040] sm:text-2xl">{value}</p>
        )}
      </CardContent>
    </Card>
  )
}

export function DashboardStats({
  loading,
  totalLeads,
  conversionRate,
  siteVisits,
  closed,
  followUpsDueToday,
  overdueFollowUps,
  hotLeads,
}) {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#5c6478]">
        Pipeline
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total leads" value={totalLeads ?? 0} icon={LayoutDashboard} loading={loading} />
        <StatCard
          title="Conversion rate"
          value={`${conversionRate ?? 0}%`}
          icon={Percent}
          loading={loading}
        />
        <StatCard title="Site visits" value={siteVisits ?? 0} icon={MapPin} loading={loading} />
        <StatCard title="Closed deals" value={closed ?? 0} icon={CheckCircle} loading={loading} />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#5c6478]">
        Action queue
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard
          title="Follow-ups today"
          value={followUpsDueToday ?? 0}
          icon={AlarmClock}
          loading={loading}
          highlight={Boolean(followUpsDueToday)}
        />
        <StatCard
          title="Overdue follow-ups"
          value={overdueFollowUps ?? 0}
          icon={AlarmClock}
          loading={loading}
          highlight={Boolean(overdueFollowUps)}
        />
        <StatCard title="Urgent priority" value={hotLeads ?? 0} icon={Flame} loading={loading} />
      </div>
    </div>
  )
}
