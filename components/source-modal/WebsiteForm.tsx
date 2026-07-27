"use client"

import { Dispatch, SetStateAction } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCreateSource } from "@/hooks/useCreateSource"
import axios from "axios"
type WebsiteFormProps = {
  webUrl: string
  setWebUrl: Dispatch<SetStateAction<string>>
  onClose: () => void
}

export default function WebsiteForm({
  webUrl,
  setWebUrl,
  onClose,
}: WebsiteFormProps) {
  const createSourceMutation = useCreateSource({
    onClose,
  })
  const handleSubmit = async () => {
    if (!webUrl) return

    const formData = new FormData()
    formData.append("type", "weburl")
    formData.append("url", webUrl)

    await createSourceMutation.mutateAsync(formData)
  }

  return (
    <div className="flex flex-col gap-4">
      <Input
        type="url"
        placeholder="https://example.com"
        value={webUrl}
        onChange={(e) => setWebUrl(e.target.value)}
      />

      <Button
        className="w-full"
        disabled={!webUrl.trim()}
        onClick={handleSubmit}
      >
        Submit
      </Button>
    </div>
  )
}
