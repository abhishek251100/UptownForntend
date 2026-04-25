import { logger } from "../utils/logger.js"

export function errorHandler(err, _req, res, _next) {
  logger.error(err.message, { stack: err.stack })
  const status = err.status || err.statusCode || 500
  const message = err.message || "Internal Server Error"
  res.status(status).json({ error: message })
}
