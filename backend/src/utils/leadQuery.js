/** Shared list/export filter logic for leads */

export function sortOrder(sort) {
  switch (sort) {
    case "date_asc":
      return { createdAt: "asc" }
    case "budget_asc":
      return { budget: "asc" }
    case "budget_desc":
      return { budget: "desc" }
    case "followup_asc":
      return [{ followUpAt: "asc" }, { createdAt: "desc" }]
    case "followup_desc":
      return [{ followUpAt: "desc" }, { createdAt: "desc" }]
    case "date_desc":
    default:
      return { createdAt: "desc" }
  }
}

function startOfLocalDay() {
  const n = new Date()
  return new Date(n.getFullYear(), n.getMonth(), n.getDate())
}

function addDays(d, days) {
  const x = new Date(d)
  x.setDate(x.getDate() + days)
  return x
}

/**
 * @param {Record<string, unknown>} query — same shape as list leads query (validated)
 */
export function buildLeadsWhere(query) {
  const { search, source, status, priority, followUp } = query
  const todayStart = startOfLocalDay()
  const todayEnd = addDays(todayStart, 1)
  const weekEnd = addDays(todayEnd, 7)

  let followUpAtFilter = {}
  if (followUp === "overdue") {
    followUpAtFilter = { followUpAt: { lt: todayStart, not: null } }
  } else if (followUp === "today") {
    followUpAtFilter = { followUpAt: { gte: todayStart, lt: todayEnd } }
  } else if (followUp === "week") {
    followUpAtFilter = { followUpAt: { gte: todayEnd, lt: weekEnd } }
  }

  const statusFilter = status
    ? { status }
    : followUp
      ? { status: { not: "CLOSED" } }
      : {}

  return {
    isDeleted: false,
    ...(source && { source }),
    ...statusFilter,
    ...(priority && { priority }),
    ...followUpAtFilter,
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { phone: { contains: search } },
      ],
    }),
  }
}
