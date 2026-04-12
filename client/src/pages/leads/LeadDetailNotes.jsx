import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export function LeadDetailNotes({ disabled, onAdd }) {
  const [text, setText] = useState("")

  const handleAdd = async () => {
    const t = text.trim()
    if (!t) return
    await onAdd(t)
    setText("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Log a note</CardTitle>
        <CardDescription>
          Site-visit feedback, pricing discussions, and objections — all show up in the activity
          timeline.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          placeholder="What happened on the call or visit?"
          value={text}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
          className="min-h-[100px]"
        />
        <Button type="button" disabled={disabled || !text.trim()} onClick={handleAdd}>
          Add to timeline
        </Button>
      </CardContent>
    </Card>
  )
}
