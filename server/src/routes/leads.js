import { Router } from "express"
import {
  getLeads,
  createLead,
  getLeadById,
  updateLead,
  deleteLead,
  addNote,
  updateStatus,
} from "../controllers/leadController.js"
import { validate } from "../middleware/validate.js"
import {
  createLeadSchema,
  updateLeadSchema,
  addNoteSchema,
  updateStatusSchema,
  listLeadsQuerySchema,
  idParamSchema,
} from "../validators/leadSchemas.js"

const router = Router()

router.get("/", validate(listLeadsQuerySchema, "query"), getLeads)
router.post("/", validate(createLeadSchema), createLead)
router.get("/:id", validate(idParamSchema, "params"), getLeadById)
router.patch("/:id", validate(idParamSchema, "params"), validate(updateLeadSchema), updateLead)
router.delete("/:id", validate(idParamSchema, "params"), deleteLead)
router.post("/:id/notes", validate(idParamSchema, "params"), validate(addNoteSchema), addNote)
router.patch(
  "/:id/status",
  validate(idParamSchema, "params"),
  validate(updateStatusSchema),
  updateStatus
)

export default router
