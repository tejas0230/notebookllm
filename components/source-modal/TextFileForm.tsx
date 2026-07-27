"use client"

import { Dispatch, SetStateAction } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"

import { FileCodeIcon, XIcon } from "lucide-react"
import { useCreateSource } from "@/hooks/useCreateSource"
type TextFileFormProps = {
  text: string
  setText: Dispatch<SetStateAction<string>>

  textFile: File | null
  setTextFile: Dispatch<SetStateAction<File | null>>

  onClose: () => void
}

export default function TextFileForm({
  text,
  setText,
  textFile,
  setTextFile,
  onClose,
}: TextFileFormProps) {
  const createSourceMutation = useCreateSource({
    onClose,
  })

  const handleSubmit = async () => {
    if (!text && !textFile) return

    const formData = new FormData()
    formData.append("type", "text")

    if (text) {
      formData.append("text", text)
    }
    if (textFile) {
      formData.append("file", textFile)
    }

    await createSourceMutation.mutateAsync(formData)
  }

  return (
    <div className="flex flex-col gap-4">
      {!textFile && (
        <>
          <Textarea
            placeholder="Enter text here..."
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="text-center text-sm text-muted-foreground">OR</div>

          <Input
            type="file"
            accept=".txt"
            onChange={(e) => {
              const file = e.target.files?.[0]

              if (file) {
                setTextFile(file)
                setText("")
              }
            }}
          />
        </>
      )}

      {textFile && (
        <Attachment className="w-full">
          <AttachmentMedia>
            <FileCodeIcon />
          </AttachmentMedia>

          <AttachmentContent>
            <AttachmentTitle>{textFile.name}</AttachmentTitle>

            <AttachmentDescription>
              TXT · {(textFile.size / 1024).toFixed(1)} KB
            </AttachmentDescription>
          </AttachmentContent>

          <AttachmentActions>
            <AttachmentAction
              aria-label="Remove text file"
              onClick={() => setTextFile(null)}
            >
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      )}

      <Button
        className="w-full"
        disabled={!text.trim() && !textFile}
        onClick={handleSubmit}
      >
        Submit
      </Button>
    </div>
  )
}
