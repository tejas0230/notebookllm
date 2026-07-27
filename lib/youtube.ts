import { title } from "process";
import { Innertube, UniversalCache } from "youtubei.js";
import { YoutubeTranscript } from "youtube-transcript";
import { v4 as uuid } from "uuid";




interface TranscriptSegment {
  text: string;
  start: number;      // milliseconds
  end: number;        // duration in milliseconds
}

interface CombinedTranscript {
  text: string;
  start: number;      // milliseconds
  end: number;        // milliseconds
}

export interface Chunk {
  chunkIndex: number;
  text: string;

  metadata: {
    sourceType: "youtube";
    start: number;
    end: number;
  };
}

export function ytChunker(
  transcript: CombinedTranscript[]
): Chunk[] {
  return transcript.map((segment, index) => ({
    chunkIndex: index,
    text: segment.text.trim(),

    metadata: {
      sourceType: "youtube",
      start: segment.start,
      end: segment.end,
    },
  }));
}

const yt = await Innertube.create({
  cache: new UniversalCache(false),
});

export async function getVideoInfo(videoId: string) {
  const info = await yt.getBasicInfo(videoId);

  return {
    id: info.basic_info.id,
    title: info.basic_info.title,
    description: info.basic_info.short_description,
    channel: info.basic_info.author,
    duration: info.basic_info.duration,
    thumbnail: info.basic_info.thumbnail?.[0]?.url,
  };
}

export async function getVideoTitle(url:string){
  const videoId = extractVideoId(url);
  const info = await yt.getBasicInfo(videoId!);
  return info.basic_info.title;
}

export function extractVideoId(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    console.log(parsedUrl);
    // https://youtu.be/VIDEO_ID
    if (parsedUrl.hostname === "youtu.be") {
      return parsedUrl.pathname.slice(1);
    }

    // https://www.youtube.com/watch?v=VIDEO_ID
    if (
      parsedUrl.hostname === "www.youtube.com" ||
      parsedUrl.hostname === "youtube.com" ||
      parsedUrl.hostname === "m.youtube.com"
    ) {
      return parsedUrl.searchParams.get("v");
    }

    // https://www.youtube.com/embed/VIDEO_ID
    if (parsedUrl.pathname.startsWith("/embed/")) {
      return parsedUrl.pathname.split("/")[2];
    }

    // https://www.youtube.com/shorts/VIDEO_ID
    if (parsedUrl.pathname.startsWith("/shorts/")) {
      return parsedUrl.pathname.split("/")[2];
    }

    return null;
  } catch {
    return null;
  }
}

export async function getTranscript(videoId: string) {
  const transcript = await YoutubeTranscript.fetchTranscript(videoId);

  return transcript.map((line) => ({
    text: line.text,
    start: line.offset,
    end: line.duration,
  }));
}

function msToTimestamp(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
}

export function combineTranscript(
  transcript: TranscriptSegment[],
  windowMs = 30_000
): CombinedTranscript[] {
  if (transcript.length === 0) return [];

  const combined: CombinedTranscript[] = [];

  let currentChunk: CombinedTranscript = {
    start: transcript[0].start,
    end: transcript[0].start + transcript[0].end,
    text: "",
  };

  for (const segment of transcript) {
    const segmentEnd = segment.start + segment.end;

    // If adding this segment would exceed the window,
    // save the current chunk and start a new one.
    if (segment.start - currentChunk.start >= windowMs) {
      currentChunk.text = currentChunk.text.replace(/\s+/g, " ").trim();
      combined.push(currentChunk);

      currentChunk = {
        start: segment.start,
        end: segmentEnd,
        text: "",
      };
    }

    currentChunk.text += ` ${segment.text}`;
    currentChunk.end = segmentEnd;
  }

  // Push the final chunk
  if (currentChunk.text.trim()) {
    currentChunk.text = currentChunk.text.replace(/\s+/g, " ").trim();
    combined.push(currentChunk);
  }

  return combined;
}