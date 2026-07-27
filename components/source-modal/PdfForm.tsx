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
type PDFFormProps = {
  pdfFile: File | null;
  setPdfFile: Dispatch<SetStateAction<File | null>>;
  onClose: ()=>void;
};

export default function PDFForm({
  pdfFile,
  setPdfFile,
  onClose
}: PDFFormProps) {

  const createSourceMutation = useCreateSource({
    onClose
  })
  const handleSubmit = async () => {
    if (!pdfFile) return;

    console.log(pdfFile);

    const formData = new FormData();
    formData.append("type","pdf");
    formData.append("file",pdfFile);

    await createSourceMutation.mutateAsync(formData);

  }

  return (
    <div className="flex flex-col gap-4">
      {!pdfFile && (
        <Input
          type="file"
          accept=".pdf"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (file) {
              setPdfFile(file);
            }
          }}
        />
      )}

      {pdfFile && (
        <Attachment className="w-full">
          <AttachmentMedia>
            <FileCodeIcon />
          </AttachmentMedia>

          <AttachmentContent>
            <AttachmentTitle>{pdfFile.name}</AttachmentTitle>

            <AttachmentDescription>
              PDF · {(pdfFile.size / 1024).toFixed(1)} KB
            </AttachmentDescription>
          </AttachmentContent>

          <AttachmentActions>
            <AttachmentAction
              aria-label="Remove PDF"
              onClick={() => setPdfFile(null)}
            >
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      )}

      <Button
        className="w-full"
        disabled={!pdfFile}
        onClick={handleSubmit}
      >
        Submit
      </Button>
    </div>
  );
}