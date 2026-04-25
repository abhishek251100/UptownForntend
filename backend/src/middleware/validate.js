/**
 * Joi validation middleware factory.
 * @param {import('joi').ObjectSchema} schema
 * @param {'body' | 'query' | 'params'} source
 */
export function validate(schema, source = "body") {
  return (req, res, next) => {
    const data = source === "body" ? req.body : source === "query" ? req.query : req.params
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
    })
    if (error) {
      const message = error.details.map((d) => d.message).join(", ")
      return res.status(400).json({ error: message })
    }
    if (source === "body") req.body = value
    else if (source === "query") req.query = value
    else req.params = value
    next()
  }
}
