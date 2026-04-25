import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { submitPublicLead } from "@/api/publicLeads"
import { landingFormSchema } from "@/schemas/landingFormSchema"
import { PROPERTY_LABELS } from "@/lib/labels"

const selectClass =
  "h-11 w-full rounded-lg border border-white/20 bg-white/10 px-3 text-sm text-white backdrop-blur-sm placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9962A]"

export function LandingLeadForm() {
  const [thankYou, setThankYou] = useState(false)
  const [validationBanner, setValidationBanner] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(landingFormSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      budget: "",
      location: "",
      propertyType: "",
      message: "",
    },
  })

  const mutation = useMutation({
    mutationFn: (body) => submitPublicLead(body),
    onSuccess: () => {
      reset()
      setThankYou(true)
      setValidationBanner(null)
    },
  })

  const onSubmit = (values) => {
    setValidationBanner(null)
    setThankYou(false)
    mutation.reset()
    const payload = {
      name: values.name,
      phone: values.phone,
      email: values.email,
      budget: typeof values.budget === "number" ? values.budget : Number(values.budget),
      location: values.location,
      propertyType: values.propertyType,
      message: values.message?.trim() || undefined,
    }
    mutation.mutate(payload)
  }

  const onInvalid = (fieldErrors) => {
    const first = Object.values(fieldErrors).find((e) => e?.message)?.message
    setValidationBanner(
      first ||
        "Fill in every required field (including property type and a 10-digit phone number)."
    )
    console.error("Landing form validation failed", fieldErrors)
  }

  return (
    <div className="rounded-2xl border border-white/15 bg-white/5 p-6 shadow-2xl backdrop-blur-md md:p-8">
      <h2 className="text-lg font-semibold text-white md:text-xl">Request a callback</h2>
      <p className="mt-1 text-sm text-white/70">
        Same pipeline as the CRM — your team sees this instantly in UpTown CRM.
      </p>
      {validationBanner && (
        <p
          className="mt-4 rounded-lg border border-amber-400/40 bg-amber-950/40 px-3 py-2 text-sm text-amber-100"
          role="alert"
        >
          {validationBanner}
        </p>
      )}
      {mutation.isError && (
        <p className="mt-4 rounded-lg border border-red-400/30 bg-red-950/50 px-3 py-2 text-sm text-red-100">
          {mutation.error?.message || "Something went wrong"}
        </p>
      )}
      {thankYou && (
        <p className="mt-4 rounded-lg border border-emerald-400/30 bg-emerald-950/40 px-3 py-2 text-sm text-emerald-100">
          Thank you — we&apos;ll contact you shortly.
        </p>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label className="text-white/90" htmlFor="lp-name">
            Full name *
          </Label>
          <Input
            id="lp-name"
            className="border-white/20 bg-white/10 text-white placeholder:text-white/40"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-xs font-medium text-red-200">{errors.name.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label className="text-white/90" htmlFor="lp-phone">
            Phone (10 digits) *
          </Label>
          <Input
            id="lp-phone"
            inputMode="numeric"
            maxLength={10}
            className="border-white/20 bg-white/10 text-white placeholder:text-white/40"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs font-medium text-red-200">{errors.phone.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label className="text-white/90" htmlFor="lp-email">
            Email *
          </Label>
          <Input
            id="lp-email"
            type="email"
            className="border-white/20 bg-white/10 text-white placeholder:text-white/40"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs font-medium text-red-200">{errors.email.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label className="text-white/90" htmlFor="lp-budget">
            Budget (lakhs) *
          </Label>
          <Input
            id="lp-budget"
            type="number"
            step="0.01"
            min="0"
            className="border-white/20 bg-white/10 text-white placeholder:text-white/40"
            {...register("budget")}
          />
          {errors.budget && (
            <p className="text-xs font-medium text-red-200">{errors.budget.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label className="text-white/90" htmlFor="lp-loc">
            Preferred location *
          </Label>
          <Input
            id="lp-loc"
            className="border-white/20 bg-white/10 text-white placeholder:text-white/40"
            {...register("location")}
          />
          {errors.location && (
            <p className="text-xs font-medium text-red-200">{errors.location.message}</p>
          )}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label className="text-white/90" htmlFor="lp-pt">
            Property type *
          </Label>
          <select id="lp-pt" className={selectClass} {...register("propertyType")}>
            <option value="" className="bg-[#0F2040]">
              Select…
            </option>
            {Object.entries(PROPERTY_LABELS).map(([k, v]) => (
              <option key={k} value={k} className="bg-[#0F2040]">
                {v}
              </option>
            ))}
          </select>
          {errors.propertyType && (
            <p className="text-xs font-medium text-red-200">{errors.propertyType.message}</p>
          )}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label className="text-white/90" htmlFor="lp-msg">
            Message (optional)
          </Label>
          <Textarea
            id="lp-msg"
            className="min-h-[88px] border-white/20 bg-white/10 text-white placeholder:text-white/40"
            placeholder="Tell us what you are looking for..."
            {...register("message")}
          />
        </div>
      </div>
      <Button
        type="button"
        className="mt-6 w-full bg-[#C9962A] text-[#0F2040] hover:bg-[#d9a73d] md:w-auto"
        size="lg"
        disabled={mutation.isPending}
        onClick={handleSubmit(onSubmit, onInvalid)}
      >
        {mutation.isPending ? "Sending…" : "Get in touch"}
      </Button>
    </div>
  )
}
