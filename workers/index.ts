import "dotenv/config";
import { Worker } from "bullmq"
import { connection } from "@/lib/queue";
import { connect } from "@/dbconfig/dbconfig";
import Source from "@/models/SourceModel";
import { processYTVideo } from "./ytProcessor";
connect();

const worker = new Worker(
  "ingestion",
  async (job) => {
    console.log(`Processing Job: ${job.name}`)
    console.log(job.data)

    const { sourceId } = job.data
    const source = await Source.findById(sourceId);

    switch(source.type){
        case "youtube":
          await processYTVideo(source);
        break;

        case "weburl":
        
        break;

        case "pdf":

        break;

        case "vtt":

        break;

        case "text":

        break;

        default:
    }

    console.log(`Finished processing ${sourceId}`)
  },
  {
    connection,
    concurrency: 5,
  }
)

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});

console.log("Worker is listening on 'ingestion' queue...");