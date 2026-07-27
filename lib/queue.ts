import IORedis from "ioredis";
import { Queue } from "bullmq";

export const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});

connection.on("error", console.error);

export const ingestionQueue = new Queue("ingestion", {
  connection,
});