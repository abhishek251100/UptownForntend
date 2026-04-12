import { Router } from "express"
import { createPublicLead } from "../controllers/publicLeadController.js"
import { validate } from "../middleware/validate.js"
import { publicLeadSchema } from "../validators/leadSchemas.js"

const router = Router()

router.post("/leads", validate(publicLeadSchema), createPublicLead)

export default router
