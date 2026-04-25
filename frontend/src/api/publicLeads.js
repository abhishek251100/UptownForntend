/**
 * Landing ingest calls backend API directly in production.
 */
export async function submitPublicLead(payload) {
  const base = (import.meta.env.VITE_API_URL || "http://localhost:4000/api").replace(/\/$/, "")
  const res = await fetch(`${base}/public/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  let data = {}
  try {
    data = await res.json()
  } catch {
    /* ignore */
  }
  if (!res.ok) {
    console.error(data)
    throw new Error(data.error || `Request failed (${res.status})`)
  }
  return data
}
