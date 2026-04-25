export const PRIORITY_LABELS = {
  NORMAL: "Standard",
  HIGH: "High",
  URGENT: "Urgent",
}

export const SOURCE_LABELS = {
  FACEBOOK: "Facebook",
  GOOGLE: "Google",
  INSTAGRAM: "Instagram",
  REFERRAL: "Referral",
  WALKIN: "Walk-in",
  WEBSITE: "Website",
  OTHER: "Other",
}

export const PROPERTY_LABELS = {
  BHK1: "1 BHK",
  BHK2: "2 BHK",
  BHK3: "3 BHK",
  BHK4: "4 BHK",
  PLOT: "Plot",
  VILLA: "Villa",
  COMMERCIAL: "Commercial",
}

export function formatMoneyLakhs(n) {
  if (n == null || Number.isNaN(n)) return "—"
  return `₹${Number(n).toLocaleString("en-IN")} L`
}

export function formatDate(iso) {
  if (!iso) return "—"
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}
