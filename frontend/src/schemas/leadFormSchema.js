import { z } from "zod"

export const leadFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z
    .string()
    .min(1, "Phone is required")
    .regex(/^\d{10}$/, "Phone must be exactly 10 digits"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  budget: z.coerce.number().positive("Budget must be a positive number"),
  location: z.string().min(1, "Location is required"),
  propertyType: z.enum(
    ["BHK1", "BHK2", "BHK3", "BHK4", "PLOT", "VILLA", "COMMERCIAL"],
    { required_error: "Property type is required" }
  ),
  source: z.enum(
    ["FACEBOOK", "GOOGLE", "INSTAGRAM", "REFERRAL", "WALKIN", "WEBSITE", "OTHER"],
    { required_error: "Lead source is required" }
  ),
  priority: z.enum(["NORMAL", "HIGH", "URGENT"]),
  followUpAt: z.string().optional(),
})
