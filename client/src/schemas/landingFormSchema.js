import { z } from "zod"

const propertyEnum = z.enum(["BHK1", "BHK2", "BHK3", "BHK4", "PLOT", "VILLA", "COMMERCIAL"])

export const landingFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z
    .string()
    .min(1, "Phone is required")
    .regex(/^\d{10}$/, "Phone must be exactly 10 digits"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  budget: z
    .string()
    .min(1, "Budget is required")
    .refine((s) => {
      const n = Number(s)
      return !Number.isNaN(n) && n > 0
    }, "Enter a budget greater than 0 (lakhs)")
    .transform((s) => Number(s)),
  location: z.string().min(1, "Preferred location is required"),
  propertyType: z
    .string()
    .min(1, "Choose a property type")
    .pipe(propertyEnum),
  message: z.string().max(5000).optional(),
})
