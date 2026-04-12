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
    const msg = err.response?.data?.error || err.message || "Request failed"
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
