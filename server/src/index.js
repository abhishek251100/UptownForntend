import "./loadEnv.js"
import "express-async-errors"
import express from "express"
import cors from "cors"
import leadsRouter from "./routes/leads.js"
import dashboardRouter from "./routes/dashboard.js"
import publicRouter from "./routes/public.js"
import { errorHandler } from "./middleware/errorHandler.js"
import { logger } from "./utils/logger.js"

const app = express()
const PORT = Number(process.env.PORT) || 4000

app.use(
  cors({
    origin: true,
    credentials: true,
  })
)
app.use(express.json())

app.get("/api/health", (_req, res) => {
  res.json({ ok: true })
})

app.use("/api/public", publicRouter)
app.use("/api/leads", leadsRouter)
app.use("/api/dashboard", dashboardRouter)

app.use(errorHandler)

app.listen(PORT, () => {
  logger.info(`Lead CRM API listening on port ${PORT}`)
})
