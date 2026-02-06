import "dotenv/config"
import express from 'express'
import redisClient, { connectRedis } from './config/redis';
import { createQueue, createWorker } from './config/bull';
import { sendEmail } from "./email/emails";

const app = express();
const PORT = process.env.PORT || 3000; 

// const myQueue = createQueue("test");
const emailQueue = createQueue('emails')

async function start() {
    // Connect to Redis first 
    await connectRedis();
    
    const emailDdata = [
        {to: "ajayifavour81@gmail.com", subject: "Welcome", body: "Welcome to bullmq this is testing email."},
        {to: "ajayivictor291@gmail.com", subject: "Welcome", body: "Welcome to bullmq this is testing email."},
        {to: "fevico1000a@gmail.com", subject: "Welcome", body: "Welcome to bullmq this is testing email from bullmq."},
        {to: "favourfromcoconut@gmail.com", subject: "Welcome", body: "Welcome to bullmq this is testing email from bullmq."}
    ]
    // Add a job
    // await myQueue.add("testing", {custmer1: "joh doe", email: "johndoe@email.com"})
    await emailQueue.addBulk(emailDdata.map((email) => ({
        name: "send-email",
        data: email,
        opts: {
            attempts: 3,
            backoff: {
                type: 'exponential',
                delay: 5000
            },
            removeOnComplete: true,
            removeOnFail: true 
        }
    }))
)
    
    // Create and start the worker
    // const worker = createWorker("test", async job => {
    //     console.log("queue data", job.data)
    // });

    // create worker for email 
    const emailWorker = createWorker("emails", async (job) => {
        console.log("job from email" ,job.data)
        const {to, subject, body} = job.data;
        await sendEmail(to, subject, body)
    }, {concurrency: 1, limiter: {max:2, duration: 1000}})

    app.get("/", (req, res) => {
        res.send("Hello, World!"); 
    });

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

start().catch(err => {
    console.error('Failed to start app:', err);
    process.exit(1);
});