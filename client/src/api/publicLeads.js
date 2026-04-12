/**
 * Landing ingest: same path locally (Vite proxy → Express) and on Vercel (serverless api/public/leads).
 */
export async function submitPublicLead(payload) {
  const res = await fetch("/api/public/leads", {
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
