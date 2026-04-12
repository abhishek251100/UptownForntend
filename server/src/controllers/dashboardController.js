import { prisma } from "../lib/prisma.js"
import { logger } from "../utils/logger.js"

function startOfLocalDay() {
  const n = new Date()
  return new Date(n.getFullYear(), n.getMonth(), n.getDate())
}

function addDays(d, days) {
  const x = new Date(d)
  x.setDate(x.getDate() + days)
  return x
}

export async function getDashboard(req, res) {
  try {
    const baseWhere = { isDeleted: false }
    const activePipeline = { ...baseWhere, status: { not: "CLOSED" } }
    const todayStart = startOfLocalDay()
    const todayEnd = addDays(todayStart, 1)

    const [
      totalLeads,
      bySource,
      byStatus,
      followUpsDueToday,
      overdueFollowUps,
      hotLeads,
    ] = await prisma.$transaction([
      prisma.lead.count({ where: baseWhere }),
      prisma.lead.groupBy({
        by: ["source"],
        where: baseWhere,
        _count: { _all: true },
      }),
      prisma.lead.groupBy({
        by: ["status"],
        where: baseWhere,
        _count: { _all: true },
      }),
      prisma.lead.count({
        where: {
          ...activePipeline,
          followUpAt: { gte: todayStart, lt: todayEnd },
        },
      }),
      prisma.lead.count({
        where: {
          ...activePipeline,
          followUpAt: { lt: todayStart, not: null },
        },
      }),
      prisma.lead.count({
        where: {
          ...activePipeline,
          priority: "URGENT",
        },
      }),
    ])
    const closedCount =
      byStatus.find((r) => r.status === "CLOSED")?._count._all ?? 0
    const conversionRate =
      totalLeads === 0 ? 0 : Math.round((closedCount / totalLeads) * 10000) / 100

    const leadsBySource = bySource.map((row) => ({
      source: row.source,
      count: row._count._all,
    }))
    const statusDistribution = byStatus.map((row) => ({
      status: row.status,
      count: row._count._all,
    }))

    res.json({
      totalLeads,
      leadsBySource,
      statusDistribution,
      conversionRate,
      followUpsDueToday,
      overdueFollowUps,
      hotLeads,
    })
  } catch (e) {
    console.error(e)
    logger.error("getDashboard failed", { error: e.message })
    throw e
  }
}
