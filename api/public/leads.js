import { neon } from "@neondatabase/serverless"
import Joi from "joi"

const propertyTypes = [
  "BHK1",
  "BHK2",
  "BHK3",
  "BHK4",
  "PLOT",
  "VILLA",
  "COMMERCIAL",
]

const schema = Joi.object({
  name: Joi.string().trim().min(1).max(200).required(),
  phone: Joi.string()
    .pattern(/^\d{10}$/)
    .required()
    .messages({ "string.pattern.base": "Phone must be exactly 10 digits" }),
  email: Joi.string().trim().email().required(),
  budget: Joi.number().positive().required(),
  location: Joi.string().trim().min(1).max(500).required(),
  propertyType: Joi.string()
    .valid(...propertyTypes)
    .required(),
  message: Joi.string().trim().max(5000).allow("").optional(),
})

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ""
    req.on("data", (c) => {
      raw += c
    })
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch (e) {
        reject(e)
      }
    })
    req.on("error", reject)
  })
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")

  if (req.method === "OPTIONS") {
    return res.status(204).end()
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const body = await parseBody(req)
    const { error, value } = schema.validate(body, { abortEarly: false, stripUnknown: true })
    if (error) {
      return res.status(400).json({
        error: error.details.map((d) => d.message).join(", "),
      })
    }

    const dbUrl = process.env.DATABASE_URL
    if (!dbUrl) {
      console.error("DATABASE_URL is not set on Vercel")
      return res.status(500).json({ error: "Server misconfiguration" })
    }

    const sql = neon(dbUrl)
    const id = crypto.randomUUID()
    const msg = value.message?.trim()

    await sql`
      INSERT INTO "Lead" (
        "id","name","phone","email","budget","location","propertyType","source","status","isDeleted","createdAt","updatedAt"
      ) VALUES (
        ${id},
        ${value.name},
        ${value.phone},
        ${value.email},
        ${value.budget},
        ${value.location},
        CAST(${value.propertyType} AS "PropertyType"),
        CAST(${"WEBSITE"} AS "LeadSource"),
        CAST(${"NEW"} AS "LeadStatus"),
        false,
        NOW(),
        NOW()
      )
    `

    if (msg) {
      const noteId = crypto.randomUUID()
      await sql`
        INSERT INTO "Note" ("id","leadId","content","createdBy","createdAt")
        VALUES (${noteId}, ${id}, ${msg}, 'website', NOW())
      `
    }

    return res.status(201).json({ id, ok: true })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: "Could not save lead" })
  }
}
