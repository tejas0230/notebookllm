"use client"

import { Dispatch, SetStateAction } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCreateSource } from "@/hooks/useCreateSource"
type YoutubeFormProps = {
  ytLink: string
  setYtLink: Dispatch<SetStateAction<string>>
  onClose: () => void
}

export default function YoutubeForm({
  ytLink,
  setYtLink,
  onClose,
}: YoutubeFormProps) {
  const createSourceMutation = useCreateSource({
    onClose
  })
  
  const handleSubmit = async () => {
    if (!ytLink) return

    const formData = new FormData()
    formData.append("type", "youtube")
    formData.append("url", ytLink)
    await createSourceMutation.mutateAsync(formData);
  }

  return (
    <div className="flex flex-col gap-4">
      <Input
        type="text"
        placeholder="Paste YouTube URL"
        value={ytLink}
        onChange={(e) => setYtLink(e.target.value)}
      />

      <Button
        className="w-full"
        disabled={!ytLink.trim()}
        onClick={handleSubmit}
      >
        Submit
      </Button>
    </div>
  )
}
