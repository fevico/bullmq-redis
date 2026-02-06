import { createClient, RedisClientType } from 'redis';

const redisUrl = process.env.REDIS_URL ?? 'redis://localhost:6379';

export const redisClient: RedisClientType = createClient({ url: redisUrl });

redisClient.on('error', (err) => {
    console.error('Redis Client Error', err);
});   
redisClient.on('connect', () => {
    console.info('Redis client connected to', redisUrl);
});
redisClient.on('ready', () => {
    console.info('Redis client ready to use');
});

export async function connectRedis() {
    try {
        if (!redisClient.isOpen) {
            await redisClient.connect();
        }
        console.info('Connected to Redis');
        return redisClient;
    } catch (err) {
        console.error('Failed connecting to Redis', err);
        throw err;
    }
}

export default redisClient;