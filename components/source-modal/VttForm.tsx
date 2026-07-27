"use client";

import { Dispatch, SetStateAction } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";

import { FileCodeIcon, XIcon } from "lucide-react";
import { useCreateSource } from "@/hooks/useCreateSource";
type VttFormProps = {
  vttFile: File | null;
  setVttFile: Dispatch<SetStateAction<File | null>>;
  onClose: ()=>void;
};

export default function VttForm({
  vttFile,
  setVttFile,
  onClose
}: VttFormProps) {

  const createSourceMutation = useCreateSource({onClose})
 const handleSubmit = async () => {
    if (!vttFile) return

    const formData = new FormData()
    formData.append("type", "vtt")
    formData.append("file", vttFile)

    await createSourceMutation.mutateAsync(formData);
  }

  return (
    <div className="flex flex-col gap-4">
      {!vttFile && (
        <Input
          type="file"
          accept=".vtt,.srt"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (file) {
              setVttFile(file);
            }
          }}
        />
      )}

      {vttFile && (
        <Attachment className="w-full">
          <AttachmentMedia>
            <FileCodeIcon />
          </AttachmentMedia>

          <AttachmentContent>
            <AttachmentTitle>{vttFile.name}</AttachmentTitle>

            <AttachmentDescription>
              {(vttFile.name.endsWith(".srt") ? "SRT" : "VTT")} ·{" "}
              {(vttFile.size / 1024).toFixed(1)} KB
            </AttachmentDescription>
          </AttachmentContent>

          <AttachmentActions>
            <AttachmentAction
              aria-label="Remove subtitle file"
              onClick={() => setVttFile(null)}
            >
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      )}

      <Button
        className="w-full"
        disabled={!vttFile}
        onClick={handleSubmit}
      >
        Submit
      </Button>
    </div>
  );
}