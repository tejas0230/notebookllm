"use client";

import { Dispatch, SetStateAction } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import YoutubeForm from "./YoutubeForm";
import PDFForm from "./PdfForm";
import TextFileForm from "./TextFileForm";
import VttForm from "./VttForm";
import WebsiteForm from "./WebsiteForm";

type AddSourceModalProps = {
  onClose: () => void;

  source: number;
  setSource: Dispatch<SetStateAction<number>>;

  sourceTypes: {
    id: number;
    title: string;
  }[];

  ytLink: string;
  setYtLink: Dispatch<SetStateAction<string>>;

  pdfFile: File | null;
  setPdfFile: Dispatch<SetStateAction<File | null>>;

  text: string;
  setText: Dispatch<SetStateAction<string>>;

  textFile: File | null;
  setTextFile: Dispatch<SetStateAction<File | null>>;

  vttFile: File | null;
  setVttFile: Dispatch<SetStateAction<File | null>>;

  webUrl: string;
  setWebUrl: Dispatch<SetStateAction<string>>;
};

export default function AddSourceModal({
  onClose,

  source,
  setSource,

  sourceTypes,

  ytLink,
  setYtLink,

  pdfFile,
  setPdfFile,

  text,
  setText,

  textFile,
  setTextFile,

  vttFile,
  setVttFile,

  webUrl,
  setWebUrl,
}: AddSourceModalProps) {
  function renderSourceContent() {
    switch (source) {
      case 0:
        return (
          <YoutubeForm
            ytLink={ytLink}
            setYtLink={setYtLink}
            onClose={onClose}
          />
        );

      case 1:
        return (
          <PDFForm
            pdfFile={pdfFile}
            setPdfFile={setPdfFile}
            onClose={onClose}

          />
        );

      case 2:
        return (
          <TextFileForm
            text={text}
            setText={setText}
            textFile={textFile}
            setTextFile={setTextFile}
            onClose={onClose}

          />
        );

      case 3:
        return (
          <VttForm
            vttFile={vttFile}
            setVttFile={setVttFile}
            onClose={onClose}

          />
        );

      case 4:
        return (
          <WebsiteForm
            webUrl={webUrl}
            setWebUrl={setWebUrl}
            onClose={onClose}

          />
        );

      default:
        return null;
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <Card
        className="w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Add Source</CardTitle>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            ✕
          </Button>
        </CardHeader>

        <Separator />

        <CardContent className="space-y-6 ">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {sourceTypes.map((item) => (
              <Card
                key={item.id}
                className={`cursor-pointer transition-all hover:border-primary hover:shadow-md ${
                  source === item.id
                    ? "border-primary ring-2 ring-primary"
                    : ""
                }`}
                onClick={() => setSource(item.id)}
              >
                <CardContent className="flex h-12 items-center justify-center text-center font-medium">
                  {item.title}
                </CardContent>
              </Card>
            ))}
          </div>

          {renderSourceContent()}
        </CardContent>
      </Card>
    </div>
  );
}