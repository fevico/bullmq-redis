import { Queue, Worker, QueueScheduler, QueueOptions, WorkerOptions } from 'bullmq';

// Reuse the same REDIS_URL that the app uses.
const redisUrl = process.env.REDIS_URL ?? 'redis://localhost:6379';

// bullmq expects a connection object (usually ioredis options).
const connection = { connection: { url: redisUrl } } as Partial<QueueOptions & WorkerOptions>;

/**
 * Create a Queue instance.
 * Call `createQueue('my-queue')` to get a `Queue` you can add jobs to.
 */
export function createQueue(name: string, opts?: Partial<QueueOptions>) {
  return new Queue(name, { ...(connection as any), ...(opts as any) });
}

/**
 * Create a QueueScheduler for delayed/retry jobs (recommended).
 * Keep the scheduler running while your app is alive.
 */
export function createQueueScheduler(name: string) {
  return new QueueScheduler(name, connection as any);
}

/**
 * Create a Worker to process jobs for `name`.
 * `processor` is a function that receives a job and returns a value or promise.
 */
export function createWorker(name: string, processor: (job: any) => Promise<any> | any, opts?: Partial<WorkerOptions>) {
  return new Worker(name, processor as any, { ...(connection as any), ...(opts as any) });
}

export default {
  createQueue,
  createWorker,
  createQueueScheduler,
};
