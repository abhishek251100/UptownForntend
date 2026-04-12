import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const steps = [
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "SITE_VISIT", label: "Site Visit" },
  { value: "CLOSED", label: "Closed" },
]

export function LeadDetailStatus({ current, disabled, onChange }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pipeline status</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {steps.map((s) => (
          <Button
            key={s.value}
            type="button"
            size="sm"
            variant={current === s.value ? "secondary" : "outline"}
            disabled={disabled}
            className={cn(current === s.value && "ring-2 ring-[#C9962A]")}
            onClick={() => onChange(s.value)}
          >
            {s.label}
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
