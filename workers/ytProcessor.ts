import Source from "@/models/SourceModel"
import { getVideoInfo, extractVideoId, getTranscript, combineTranscript, ytChunker} from "@/lib/youtube";

export const processYTVideo = async(source: any) => {
    const url = source.value;

     await Source.findByIdAndUpdate(source._id, {
      status: "processing",
    });
    
    const videoId = extractVideoId(url);

    const metadata = await getVideoInfo(videoId!);

    const transcript = await getTranscript(videoId!);

    const combinedTranscript = combineTranscript(transcript);

    const chunks = ytChunker(combinedTranscript);

    console.log(chunks);

    await Source.findByIdAndUpdate(source._id, {
     status: "completed",
    });
}