import { prisma } from "../lib/prisma.js"
import { logger } from "../utils/logger.js"

export async function createPublicLead(req, res) {
  try {
    const { name, phone, email, budget, location, propertyType, message } = req.body
    const lead = await prisma.$transaction(async (tx) => {
      const created = await tx.lead.create({
        data: {
          name,
          phone,
          email,
          budget,
          location,
          propertyType,
          source: "WEBSITE",
          status: "NEW",
        },
      })
      if (message && String(message).trim()) {
        await tx.note.create({
          data: {
            leadId: created.id,
            content: String(message).trim(),
            createdBy: "website",
          },
        })
      }
      return created
    })
    res.status(201).json({ id: lead.id, ok: true })
  } catch (e) {
    console.error(e)
    logger.error("createPublicLead failed", { error: e.message })
    throw e
  }
}
