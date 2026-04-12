import { parse } from "csv-parse/sync"
import { stringify } from "csv-stringify/sync"
import multer from "multer"
import { prisma } from "../lib/prisma.js"
import { logger } from "../utils/logger.js"
import { buildLeadsWhere, sortOrder } from "../utils/leadQuery.js"
import { csvImportRowSchema } from "../validators/leadSchemas.js"

const CSV_COLUMNS = [
  "id",
  "name",
  "phone",
  "email",
  "budget",
  "location",
  "propertyType",
  "source",
  "status",
  "priority",
  "followUpAt",
  "createdAt",
]

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    const name = (file.originalname || "").toLowerCase()
    const ok =
      file.mimetype === "text/csv" ||
      file.mimetype === "application/vnd.ms-excel" ||
      file.mimetype === "text/plain" ||
      name.endsWith(".csv")
    if (ok) cb(null, true)
    else cb(new Error("Please upload a .csv file"))
  },
})

export const importLeadsUpload = (req, res, next) => {
  upload.single("file")(req, res, (err) => {
    if (err) {
      err.status = 400
      if (err.code === "LIMIT_FILE_SIZE") err.message = "File too large (max 3 MB)"
      return next(err)
    }
    next()
  })
}

function stripBom(buf) {
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    return buf.subarray(3)
  }
  return buf
}

/** Map header cell → canonical field (id / createdAt kept for round-trip but ignored on import). */
function canonicalHeader(cell) {
  const s = String(cell ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "")
  const map = {
    id: "id",
    name: "name",
    fullname: "name",
    phone: "phone",
    mobile: "phone",
    mobilenumber: "phone",
    email: "email",
    budget: "budget",
    location: "location",
    propertytype: "propertyType",
    type: "propertyType",
    source: "source",
    leadsource: "source",
    status: "status",
    priority: "priority",
    followupat: "followUpAt",
    nextfollowup: "followUpAt",
    followup: "followUpAt",
    createdat: "createdAt",
  }
  return map[s] ?? null
}

function normalizePhone(raw) {
  let s = String(raw ?? "").replace(/\D/g, "")
  if (s.length === 12 && s.startsWith("91")) s = s.slice(2)
  if (s.length === 11 && s.startsWith("0")) s = s.slice(1)
  return s
}

function parseBudget(raw) {
  const s = String(raw ?? "")
    .replace(/,/g, "")
    .trim()
  if (s === "") return NaN
  const n = Number(s)
  return n
}

function parseFollowUp(raw) {
  if (raw === undefined || raw === null) return null
  const s = String(raw).trim()
  if (s === "") return null
  const d = new Date(s)
  if (Number.isNaN(d.getTime())) return { error: "Invalid followUpAt (use ISO date or yyyy-mm-dd)" }
  return d
}

function parseCsvRecords(buffer) {
  const text = stripBom(buffer).toString("utf8")
  const raw = parse(text, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    relax_column_count: true,
  })
  return raw.map((row) => {
    const out = {}
    for (const [k, v] of Object.entries(row)) {
      const ck = canonicalHeader(k)
      if (ck) out[ck] = v
    }
    return out
  })
}

function leadToCsvRow(lead) {
  return {
    id: lead.id,
    name: lead.name,
    phone: lead.phone,
    email: lead.email,
    budget: lead.budget,
    location: lead.location,
    propertyType: lead.propertyType,
    source: lead.source,
    status: lead.status,
    priority: lead.priority,
    followUpAt: lead.followUpAt ? new Date(lead.followUpAt).toISOString() : "",
    createdAt: new Date(lead.createdAt).toISOString(),
  }
}

export function getExportTemplate(_req, res) {
  const example = [
    {
      id: "",
      name: "Sample Buyer",
      phone: "9876543210",
      email: "sample@example.com",
      budget: 85.5,
      location: "Sector 62, Noida",
      propertyType: "BHK3",
      source: "WEBSITE",
      status: "NEW",
      priority: "NORMAL",
      followUpAt: "",
      createdAt: "",
    },
  ]
  const csv = stringify(example, { header: true, columns: CSV_COLUMNS })
  const filename = "uptown-leads-template.csv"
  res.setHeader("Content-Type", "text/csv; charset=utf-8")
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`)
  res.send("\uFEFF" + csv)
}

export async function exportLeadsCsv(req, res) {
  try {
    const where = buildLeadsWhere(req.query)
    const orderBy = sortOrder(req.query.sort)
    const leads = await prisma.lead.findMany({
      where,
      orderBy,
    })
    const rows = leads.map(leadToCsvRow)
    const csv = stringify(rows, { header: true, columns: CSV_COLUMNS })
    const stamp = new Date().toISOString().slice(0, 10)
    const filename = `uptown-leads-export-${stamp}.csv`
    res.setHeader("Content-Type", "text/csv; charset=utf-8")
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`)
    res.send("\uFEFF" + csv)
  } catch (e) {
    console.error(e)
    logger.error("exportLeadsCsv failed", { error: e.message })
    throw e
  }
}

export async function importLeadsCsv(req, res) {
  try {
    if (!req.file?.buffer) {
      const err = new Error("Missing file: use form field name \"file\"")
      err.status = 400
      throw err
    }

    let records
    try {
      records = parseCsvRecords(req.file.buffer)
    } catch (e) {
      const err = new Error(e.message || "Could not parse CSV")
      err.status = 400
      throw err
    }

    if (records.length === 0) {
      const err = new Error("CSV has no data rows")
      err.status = 400
      throw err
    }

    const failed = []
    const toCreate = []

    for (let i = 0; i < records.length; i++) {
      const line = i + 2
      const rec = { ...records[i] }
      delete rec.id
      delete rec.createdAt

      const missing = ["name", "phone", "email", "budget", "location", "propertyType", "source"].filter(
        (k) => rec[k] === undefined || rec[k] === null || String(rec[k]).trim() === ""
      )
      if (missing.length) {
        failed.push({ row: line, message: `Missing: ${missing.join(", ")}` })
        continue
      }

      const phone = normalizePhone(rec.phone)
      const budget = parseBudget(rec.budget)
      const coerced = {
        ...rec,
        phone,
        budget,
      }

      const { error, value } = csvImportRowSchema.validate(coerced, {
        abortEarly: false,
        stripUnknown: true,
      })

      if (error) {
        failed.push({
          row: line,
          message: error.details.map((d) => d.message).join("; "),
        })
        continue
      }

      const fu = parseFollowUp(value.followUpAt)
      if (fu?.error) {
        failed.push({ row: line, message: fu.error })
        continue
      }

      const status = value.status && String(value.status).trim() !== "" ? value.status : "NEW"
      const priority =
        value.priority && String(value.priority).trim() !== "" ? value.priority : "NORMAL"

      toCreate.push({
        name: value.name,
        phone: value.phone,
        email: value.email,
        budget: value.budget,
        location: value.location,
        propertyType: value.propertyType,
        source: value.source,
        status,
        priority,
        followUpAt: fu,
      })
    }

    if (failed.length > 0 && toCreate.length === 0) {
      const sample = failed
        .slice(0, 3)
        .map((f) => `Line ${f.row}: ${f.message}`)
        .join(" · ")
      return res.status(400).json({
        ok: false,
        error: `No rows imported. ${sample}`,
        created: 0,
        failed,
      })
    }

    await prisma.$transaction(toCreate.map((data) => prisma.lead.create({ data })))

    res.status(201).json({
      ok: true,
      created: toCreate.length,
      failed,
      message:
        failed.length === 0
          ? `Imported ${toCreate.length} lead(s).`
          : `Imported ${toCreate.length} lead(s); ${failed.length} row(s) skipped.`,
    })
  } catch (e) {
    console.error(e)
    logger.error("importLeadsCsv failed", { error: e.message })
    throw e
  }
}
