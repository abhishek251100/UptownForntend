import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PROPERTY_LABELS, SOURCE_LABELS, PRIORITY_LABELS } from "@/lib/labels"
import { leadFormSchema } from "@/schemas/leadFormSchema"

const selectClass =
  "h-10 w-full rounded-lg border border-[#0F2040]/15 bg-white px-3 text-sm text-[#0F2040] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9962A]/50"

function toPayload(values) {
  return {
    name: values.name,
    phone: values.phone,
    email: values.email,
    budget: Number(values.budget),
    location: values.location,
    propertyType: values.propertyType,
    source: values.source,
    priority: values.priority,
    followUpAt: values.followUpAt ? new Date(values.followUpAt).toISOString() : null,
  }
}

export function LeadDetailEdit({ lead, open, onClose, onSave, saving }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(leadFormSchema),
  })

  useEffect(() => {
    if (lead && open) {
      reset({
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        budget: String(lead.budget),
        location: lead.location,
        propertyType: lead.propertyType,
        source: lead.source,
        priority: lead.priority || "NORMAL",
        followUpAt: lead.followUpAt
          ? new Date(lead.followUpAt).toISOString().slice(0, 16)
          : "",
      })
    }
  }, [lead, open, reset])

  if (!open) return null

  const submit = async (values) => {
    try {
      await onSave(toPayload(values))
      onClose()
    } catch {
      /* parent toasts errors */
    }
  }

  return (
    <Card className="border-[#C9962A]/40">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Edit lead</CardTitle>
        <Button type="button" variant="ghost" size="sm" onClick={onClose} disabled={saving}>
          Close
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="edit-name">Name *</Label>
            <Input id="edit-name" {...register("name")} />
            {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-phone">Phone *</Label>
            <Input id="edit-phone" inputMode="numeric" maxLength={10} {...register("phone")} />
            {errors.phone && <p className="text-xs text-red-600">{errors.phone.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-email">Email *</Label>
            <Input id="edit-email" type="email" {...register("email")} />
            {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-budget">Budget (lakhs) *</Label>
            <Input id="edit-budget" type="number" step="0.01" min="0" {...register("budget")} />
            {errors.budget && <p className="text-xs text-red-600">{errors.budget.message}</p>}
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="edit-location">Location *</Label>
            <Input id="edit-location" {...register("location")} />
            {errors.location && <p className="text-xs text-red-600">{errors.location.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Property type *</Label>
            <select className={selectClass} {...register("propertyType")}>
              {Object.entries(PROPERTY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            {errors.propertyType && (
              <p className="text-xs text-red-600">{errors.propertyType.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Lead source *</Label>
            <select className={selectClass} {...register("source")}>
              {Object.entries(SOURCE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            {errors.source && <p className="text-xs text-red-600">{errors.source.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Priority</Label>
            <select className={selectClass} {...register("priority")}>
              {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            {errors.priority && <p className="text-xs text-red-600">{errors.priority.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-follow">Next follow-up</Label>
            <Input id="edit-follow" type="datetime-local" {...register("followUpAt")} />
            <p className="text-xs text-[#5c6478]">Clear the field to remove follow-up.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button type="button" disabled={saving} onClick={handleSubmit(submit)}>
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
