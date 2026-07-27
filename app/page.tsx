"use client"

import { useState } from "react"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar"

import AddSourceModal from "@/components/source-modal/AddSourceModal"
import axios from "axios"
import { useQuery } from "@tanstack/react-query"

export default function Page() {
  const [isAddSourceModalOpen, setIsAddSourceModalOpen] = useState(false)

  const [source, setSource] = useState(-1)

  const [ytLink, setYtLink] = useState("")

  const [pdfFile, setPdfFile] = useState<File | null>(null)

  const [text, setText] = useState("")
  const [textFile, setTextFile] = useState<File | null>(null)

  const [vttFile, setVttFile] = useState<File | null>(null)

  const [webUrl, setWebUrl] = useState("")

  const getSourceList = async () => {
    const result = await axios.get("/api/sources")
    // console.log(result.data);
    return result.data.sources
  }

  const { data: sources = [] } = useQuery({
    queryKey: ["sources"],
    queryFn: getSourceList,
    refetchInterval: (query) => {
    const sources = query.state.data ?? [];

    const hasPending = sources.some(
      (source: any) => source.status !== "completed"
    );

    return hasPending ? 500 : false; // poll every 2s, stop when all completed
  }
  })

  // console.log(data);

  const sourceTypes = [
    {
      id: 0,
      title: "Youtube Link",
    },
    {
      id: 1,
      title: "PDF Document",
    },
    {
      id: 2,
      title: "Text File",
    },
    {
      id: 3,
      title: "VTT / SRT",
    },
    {
      id: 4,
      title: "Website Link",
    },
  ]

  function openModal() {
    setIsAddSourceModalOpen(true)
  }

  function closeModal() {
    setIsAddSourceModalOpen(false)
    setSource(-1)
    setYtLink("")
    setPdfFile(null)
    setText("")
    setTextFile(null)
    setVttFile(null)
    setWebUrl("")
  }

  return (
    <>
      <Sidebar variant="inset">
        <SidebarHeader>
          <SidebarMenuItem className="rounded-lg bg-white text-black">
            <SidebarMenuButton className="p-3" onClick={openModal}>
              Add Source +
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarHeader>

        <Separator />

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Sources</SidebarGroupLabel>

            <SidebarMenu>
              {sources.map((item:any) => (
                <SidebarMenuItem key={item._id}>
                  <SidebarMenuButton className="capitalize">
                    <div className="w-[90%] truncate text-xs">
                    {item.title}
                    </div>
                    </SidebarMenuButton>
                  <SidebarMenuAction>
                    {(() => {
                      switch (item.status) {
                        case "pending":
                          return (
                            <div className="h-2 w-2 rounded-full bg-red-600" />
                          )

                        case "processing":
                          return (
                            <div className="h-2 w-2 rounded-full bg-yellow-500" />
                          )

                        case "completed":
                          return (
                            <div className="h-2 w-2 rounded-full bg-green-600" />
                          )

                        default:
                          return null
                      }
                    })()}
                  </SidebarMenuAction>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <SidebarInset>
        <div className="flex items-center gap-2 p-4">
          <SidebarTrigger />

          <Separator orientation="vertical" />

          <h1 className="text-lg font-semibold">Sources</h1>
        </div>

        {isAddSourceModalOpen && (
          <AddSourceModal
            onClose={closeModal}
            source={source}
            setSource={setSource}
            sourceTypes={sourceTypes}
            ytLink={ytLink}
            setYtLink={setYtLink}
            pdfFile={pdfFile}
            setPdfFile={setPdfFile}
            text={text}
            setText={setText}
            textFile={textFile}
            setTextFile={setTextFile}
            vttFile={vttFile}
            setVttFile={setVttFile}
            webUrl={webUrl}
            setWebUrl={setWebUrl}
          />
        )}
      </SidebarInset>
    </>
  )
}
