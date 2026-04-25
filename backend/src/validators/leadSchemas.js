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
const sources = ["FACEBOOK", "GOOGLE", "INSTAGRAM", "REFERRAL", "WALKIN", "WEBSITE", "OTHER"]
const statuses = ["NEW", "CONTACTED", "SITE_VISIT", "CLOSED"]
const priorities = ["NORMAL", "HIGH", "URGENT"]

export const createLeadSchema = Joi.object({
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
  source: Joi.string()
    .valid(...sources)
    .required(),
  priority: Joi.string().valid(...priorities).optional(),
  followUpAt: Joi.date().iso().allow(null).optional(),
})

export const updateLeadSchema = Joi.object({
  name: Joi.string().trim().min(1).max(200),
  phone: Joi.string()
    .pattern(/^\d{10}$/)
    .messages({ "string.pattern.base": "Phone must be exactly 10 digits" }),
  email: Joi.string().trim().email(),
  budget: Joi.number().positive(),
  location: Joi.string().trim().min(1).max(500),
  propertyType: Joi.string().valid(...propertyTypes),
  source: Joi.string().valid(...sources),
  priority: Joi.string().valid(...priorities),
  followUpAt: Joi.date().iso().allow(null),
}).min(1)

export const addNoteSchema = Joi.object({
  content: Joi.string().trim().min(1).max(10000).required(),
  createdBy: Joi.string().trim().max(200).optional(),
})

export const updateStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...statuses)
    .required(),
  changedBy: Joi.string().trim().max(200).optional(),
})

export const listLeadsQuerySchema = Joi.object({
  search: Joi.string().trim().allow("").optional(),
  source: Joi.string()
    .valid(...sources)
    .optional(),
  status: Joi.string()
    .valid(...statuses)
    .optional(),
  sort: Joi.string()
    .valid(
      "date_asc",
      "date_desc",
      "budget_asc",
      "budget_desc",
      "followup_asc",
      "followup_desc"
    )
    .optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  priority: Joi.string().valid(...priorities).optional(),
  followUp: Joi.string().valid("overdue", "today", "week").optional(),
})

/** Same filters as list; used for CSV export (no pagination). */
export const exportLeadsQuerySchema = Joi.object({
  search: Joi.string().trim().allow("").optional(),
  source: Joi.string().valid(...sources).optional(),
  status: Joi.string().valid(...statuses).optional(),
  sort: Joi.string()
    .valid(
      "date_asc",
      "date_desc",
      "budget_asc",
      "budget_desc",
      "followup_asc",
      "followup_desc"
    )
    .optional(),
  priority: Joi.string().valid(...priorities).optional(),
  followUp: Joi.string().valid("overdue", "today", "week").optional(),
})

export const idParamSchema = Joi.object({
  id: Joi.string().uuid().required(),
})

/**
 * One CSV row after phone/budget coercion.
 * Empty optional enums fall back to NEW / NORMAL in the importer.
 */
export const csvImportRowSchema = Joi.object({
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
  source: Joi.string()
    .valid(...sources)
    .required(),
  status: Joi.string().valid(...statuses).allow("").optional(),
  priority: Joi.string().valid(...priorities).allow("").optional(),
  followUpAt: Joi.any().optional(),
})

/** Public landing / Vercel ingest — source is always WEBSITE server-side */
export const publicLeadSchema = Joi.object({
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
