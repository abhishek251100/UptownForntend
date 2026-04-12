import { prisma } from "../lib/prisma.js"
import { logger } from "../utils/logger.js"

function sortOrder(sort) {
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

export async function getLeads(req, res) {
  try {
    const { search, source, status, sort, page, limit, priority, followUp } = req.query
    const skip = (page - 1) * limit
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

    const where = {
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
    const orderBy = sortOrder(sort)
    const [items, total] = await prisma.$transaction([
      prisma.lead.findMany({
        where,
        orderBy,
        skip,
        take: limit,
      }),
      prisma.lead.count({ where }),
    ])
    res.json({
      data: items,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) || 1 },
    })
  } catch (e) {
    console.error(e)
    logger.error("getLeads failed", { error: e.message })
    throw e
  }
}

export async function createLead(req, res) {
  try {
    const lead = await prisma.lead.create({ data: req.body })
    res.status(201).json(lead)
  } catch (e) {
    console.error(e)
    logger.error("createLead failed", { error: e.message })
    throw e
  }
}

export async function getLeadById(req, res) {
  try {
    const { id } = req.params
    const lead = await prisma.lead.findFirst({
      where: { id, isDeleted: false },
      include: {
        notes: { orderBy: { createdAt: "desc" } },
        statusLogs: { orderBy: { changedAt: "desc" } },
      },
    })
    if (!lead) {
      const err = new Error("Lead not found")
      err.status = 404
      throw err
    }
    res.json(lead)
  } catch (e) {
    console.error(e)
    logger.error("getLeadById failed", { error: e.message })
    throw e
  }
}

export async function updateLead(req, res) {
  try {
    const { id } = req.params
    const existing = await prisma.lead.findFirst({ where: { id, isDeleted: false } })
    if (!existing) {
      const err = new Error("Lead not found")
      err.status = 404
      throw err
    }
    const lead = await prisma.lead.update({
      where: { id },
      data: req.body,
    })
    res.json(lead)
  } catch (e) {
    console.error(e)
    logger.error("updateLead failed", { error: e.message })
    throw e
  }
}

export async function deleteLead(req, res) {
  try {
    const { id } = req.params
    const existing = await prisma.lead.findFirst({ where: { id, isDeleted: false } })
    if (!existing) {
      const err = new Error("Lead not found")
      err.status = 404
      throw err
    }
    await prisma.lead.update({
      where: { id },
      data: { isDeleted: true },
    })
    res.status(204).send()
  } catch (e) {
    console.error(e)
    logger.error("deleteLead failed", { error: e.message })
    throw e
  }
}

export async function addNote(req, res) {
  try {
    const { id } = req.params
    const { content, createdBy } = req.body
    const lead = await prisma.lead.findFirst({ where: { id, isDeleted: false } })
    if (!lead) {
      const err = new Error("Lead not found")
      err.status = 404
      throw err
    }
    const note = await prisma.note.create({
      data: {
        leadId: id,
        content,
        createdBy: createdBy || "system",
      },
    })
    res.status(201).json(note)
  } catch (e) {
    console.error(e)
    logger.error("addNote failed", { error: e.message })
    throw e
  }
}

export async function updateStatus(req, res) {
  try {
    const { id } = req.params
    const { status: nextStatus, changedBy } = req.body
    const lead = await prisma.lead.findFirst({ where: { id, isDeleted: false } })
    if (!lead) {
      const err = new Error("Lead not found")
      err.status = 404
      throw err
    }
    if (lead.status === nextStatus) {
      return res.json(lead)
    }
    const [updated] = await prisma.$transaction([
      prisma.lead.update({
        where: { id },
        data: { status: nextStatus },
      }),
      prisma.statusLog.create({
        data: {
          leadId: id,
          fromStatus: lead.status,
          toStatus: nextStatus,
          changedBy: changedBy || "system",
        },
      }),
    ])
    res.json(updated)
  } catch (e) {
    console.error(e)
    logger.error("updateStatus failed", { error: e.message })
    throw e
  }
}
