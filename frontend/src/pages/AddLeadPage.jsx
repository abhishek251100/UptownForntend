import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { PROPERTY_LABELS, SOURCE_LABELS, PRIORITY_LABELS } from "@/lib/labels"
import { useCreateLeadMutation } from "@/pages/addLead/addLead.page.data"
import { leadFormSchema } from "@/schemas/leadFormSchema"

const selectClass =
  "h-10 w-full rounded-lg border border-[#0F2040]/15 bg-white px-3 text-sm text-[#0F2040] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9962A]/50"

export default function AddLeadPage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const createMut = useCreateLeadMutation()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      budget: "",
      location: "",
      propertyType: "",
      source: "",
      priority: "NORMAL",
      followUpAt: "",
    },
  })

  const onSubmit = async (values) => {
    try {
      const payload = {
        ...values,
        budget: Number(values.budget),
        priority: values.priority,
      }
      if (values.followUpAt) {
        payload.followUpAt = new Date(values.followUpAt).toISOString()
      }
      await createMut.mutateAsync(payload)
      toast({ title: "Lead created", description: "The lead was saved successfully.", variant: "success" })
      navigate("/app/leads")
    } catch (e) {
      console.error(e)
      toast({
        title: "Could not create lead",
        description: e.message,
        variant: "destructive",
      })
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F2040]">Add lead</h1>
        <p className="mt-1 text-sm text-[#5c6478]">
          Budget in lakhs. Set <span className="font-medium text-[#0F2040]">priority</span> and{" "}
          <span className="font-medium text-[#0F2040]">next follow-up</span> so the desk stays
          proactive.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Lead details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="name">Name *</Label>
              <Input id="name" {...register("name")} />
              {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input id="phone" inputMode="numeric" maxLength={10} {...register("phone")} />
              {errors.phone && <p className="text-xs text-red-600">{errors.phone.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">Budget (lakhs) *</Label>
              <Input id="budget" type="number" step="0.01" min="0" {...register("budget")} />
              {errors.budget && <p className="text-xs text-red-600">{errors.budget.message}</p>}
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="location">Location *</Label>
              <Input id="location" {...register("location")} />
              {errors.location && <p className="text-xs text-red-600">{errors.location.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="propertyType">Property type *</Label>
              <select id="propertyType" className={selectClass} {...register("propertyType")}>
                <option value="">Select…</option>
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
              <Label htmlFor="source">Lead source *</Label>
              <select id="source" className={selectClass} {...register("source")}>
                <option value="">Select…</option>
                {Object.entries(SOURCE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              {errors.source && <p className="text-xs text-red-600">{errors.source.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <select id="priority" className={selectClass} {...register("priority")}>
                {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="followUpAt">Next follow-up (optional)</Label>
              <Input id="followUpAt" type="datetime-local" {...register("followUpAt")} />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              disabled={createMut.isPending}
              onClick={handleSubmit(onSubmit)}
            >
              {createMut.isPending ? "Saving…" : "Save lead"}
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate("/app/leads")}>
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
