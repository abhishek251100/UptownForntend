import axios from "axios"

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000/api"

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
})

api.interceptors.response.use(
  (r) => r,
  (err) => {
    console.error(err)
    const d = err.response?.data
    const msg =
      (typeof d === "object" && d !== null && !Array.isArray(d) && (d.error || d.message)) ||
      (typeof d === "string" ? d : null) ||
      err.message ||
      "Request failed"
    return Promise.reject(new Error(msg))
  }
)

export async function fetchDashboard() {
  const { data } = await api.get("/dashboard")
  return data
}

export async function fetchLeads(params) {
  const { data } = await api.get("/leads", { params })
  return data
}

export async function fetchLeadById(id) {
  const { data } = await api.get(`/leads/${id}`)
  return data
}

export async function createLead(payload) {
  const { data } = await api.post("/leads", payload)
  return data
}

export async function updateLead(id, payload) {
  const { data } = await api.patch(`/leads/${id}`, payload)
  return data
}

export async function deleteLead(id) {
  await api.delete(`/leads/${id}`)
}

export async function addNote(id, payload) {
  const { data } = await api.post(`/leads/${id}/notes`, payload)
  return data
}

export async function updateLeadStatus(id, payload) {
  const { data } = await api.patch(`/leads/${id}/status`, payload)
  return data
}

function apiBaseUrl() {
  return (import.meta.env.VITE_API_URL || "http://localhost:4000/api").replace(/\/$/, "")
}

function triggerCsvDownload(blob, filenameFallback) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filenameFallback
  a.click()
  URL.revokeObjectURL(url)
}

/** Query params only (no page/limit); respects current desk filters + sort. */
export async function downloadLeadsExport(params) {
  const clean = {}
  for (const [k, v] of Object.entries(params || {})) {
    if (v !== undefined && v !== null && String(v) !== "") clean[k] = String(v)
  }
  const qs = new URLSearchParams(clean).toString()
  const url = `${apiBaseUrl()}/leads/export${qs ? `?${qs}` : ""}`
  const res = await fetch(url)
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}))
    throw new Error(errBody.error || errBody.message || `Export failed (${res.status})`)
  }
  const disposition = res.headers.get("content-disposition") || ""
  let filename = `uptown-leads-export-${new Date().toISOString().slice(0, 10)}.csv`
  const m = disposition.match(/filename="?([^";]+)"?/i)
  if (m) filename = m[1].trim()
  const blob = await res.blob()
  triggerCsvDownload(blob, filename)
}

export async function downloadLeadsTemplate() {
  const url = `${apiBaseUrl()}/leads/export/template`
  const res = await fetch(url)
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}))
    throw new Error(errBody.error || errBody.message || `Download failed (${res.status})`)
  }
  const blob = await res.blob()
  triggerCsvDownload(blob, "uptown-leads-template.csv")
}

export async function importLeadsCsv(file) {
  const fd = new FormData()
  fd.append("file", file)
  const { data } = await api.post("/leads/import", fd, {
    headers: { "Content-Type": "multipart/form-data" },
  })
  return data
}
