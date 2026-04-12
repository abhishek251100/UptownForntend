import { useMemo, useState } from "react"
import { useDebounce } from "@/hooks/useDebounce"
import { useLeadsPageData } from "@/pages/leads/leads.page.data"
import { LeadsToolbar } from "@/pages/leads/LeadsToolbar"
import { LeadsTableSection } from "@/pages/leads/LeadsTableSection"

export default function LeadsPage() {
  const [search, setSearch] = useState("")
  const [source, setSource] = useState("")
  const [status, setStatus] = useState("")
  const [priority, setPriority] = useState("")
  const [followUp, setFollowUp] = useState("")
  const [sort, setSort] = useState("date_desc")
  const [page, setPage] = useState(1)
  const debouncedSearch = useDebounce(search, 400)

  const params = useMemo(
    () => ({
      page,
      limit: 10,
      sort,
      ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
      ...(source ? { source } : {}),
      ...(status ? { status } : {}),
      ...(priority ? { priority } : {}),
      ...(followUp ? { followUp } : {}),
    }),
    [page, sort, debouncedSearch, source, status, priority, followUp]
  )

  const { data, isLoading, isFetching, isError, error, refetch } = useLeadsPageData(params)

  if (isError) {
    console.error(error)
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-900">
        <p className="font-semibold">Could not load leads</p>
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
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F2040]">Lead desk</h1>
        <p className="mt-1 max-w-2xl text-sm text-[#5c6478]">
          Filter by <span className="font-medium text-[#0F2040]">follow-up</span> and{" "}
          <span className="font-medium text-[#0F2040]">priority</span> so site visits and callbacks
          stay on radar.
        </p>
      </div>
      <LeadsToolbar
        search={search}
        onSearchChange={(v) => {
          setSearch(v)
          setPage(1)
        }}
        source={source}
        onSourceChange={(v) => {
          setSource(v)
          setPage(1)
        }}
        status={status}
        onStatusChange={(v) => {
          setStatus(v)
          setPage(1)
        }}
        priority={priority}
        onPriorityChange={(v) => {
          setPriority(v)
          setPage(1)
        }}
        followUp={followUp}
        onFollowUpChange={(v) => {
          setFollowUp(v)
          setPage(1)
        }}
        sort={sort}
        onSortChange={(v) => {
          setSort(v)
          setPage(1)
        }}
      />
      <LeadsTableSection
        rows={data?.data}
        loading={isLoading || isFetching}
        meta={data?.meta}
        onPageChange={setPage}
      />
    </div>
  )
}
