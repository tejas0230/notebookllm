import { NextRequest, NextResponse } from "next/server"
import Source from "@/models/SourceModel"
import path from "path"
import fs from "fs/promises"
import crypto from "crypto"
import { connect } from "@/dbconfig/dbconfig"
import { ingestionQueue } from "@/lib/queue"
import { getVideoTitle } from "@/lib/youtube"

export async function POST(request: NextRequest) {
  connect()

  try {
    const formData = await request.formData()
    const type = formData.get("type") as string
    const url = formData.get("url") as string | null
    const text = formData.get("text") as string | null
    const file = formData.get("file") as File | null

    let sourceData: {
      type: string
      value: string
      title: any
    }
    switch (type) {
      case "youtube":
        if (!url) {
          return NextResponse.json(
            { error: "URL is required" },
            { status: 400 }
          )
        }
        const title = await getVideoTitle(url);
        console.log(title);
        sourceData = {
          type: "youtube",
          value: url,
          title: title
        }
        break

      case "vtt":
      case "pdf":
        if (!file) {
          return NextResponse.json(
            { error: "PDF file is required" },
            { status: 400 }
          )
        }

        sourceData = {
          type: type,
          value: await saveFile(file),
          title:""
        }

        break

      case "text":
        if (!text && !file) {
          return NextResponse.json(
            { error: "Either text or a text file is required" },
            { status: 400 }
          )
        }

        if (text) {
          sourceData = {
            type: "text",
            value: text,
          title:""

          }
        } else {
          sourceData = {
            type: "text",
            value: await saveFile(file!),
          title:""

          }
        }

        break

      case "weburl":
        if (!url) {
          return NextResponse.json(
            { error: "URL is required" },
            { status: 400 }
          )
        }
        sourceData = {
          type: "weburl",
          value: url,
          title:""

        }
        break

      default:
        return NextResponse.json({ error: "Invalid Type" }, { status: 400 })
    }
    const savedSource = await Source.create({
      ...sourceData,
      status: "pending",
    })

    await ingestionQueue.add(
      "ingest-source",
      {
        sourceId: savedSource._id,
      },
      {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 5000, // 5s, then 10s, then 20s between retries
        },
      }
    )

    return NextResponse.json(
      { success: true, message: "Source added successfully", savedSource },
      { status: 200 }
    )
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function GET() {
  connect()
  try {
    const sources = await Source.find()
    return NextResponse.json(
      { success: true, message: "Sources retrieved successfully", sources },
      { status: 200 }
    )
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

const saveFile = async (file: File) => {
  const bytes = await file!.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const filename = crypto.randomUUID() + path.extname(file!.name)

  const uploadDir = path.join(process.cwd(), "public", "uploads")

  await fs.mkdir(uploadDir, { recursive: true })

  const filepath = path.join(uploadDir, filename)

  await fs.writeFile(filepath, buffer)

  return `/uploads/${filename}`
}
