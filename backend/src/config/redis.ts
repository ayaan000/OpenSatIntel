import { createClient, RedisClientType } from 'redis';
import { config } from './environment';
import { logger } from './logger';

let client: RedisClientType | null = null;

export async function initializeRedis(): Promise<void> {
    try {
        client = createClient({
            url: config.redisUrl,
        });

        client.on('error', (err) => {
            logger.error('Redis Client Error:', err);
        });

        await client.connect();
        await client.ping();

        logger.info('Redis client connected');
    } catch (error) {
        logger.warn('Redis connection failed, running without cache:', error);
        // Don't throw - allow app to run without Redis for development
    }
}

export async function getCache<T>(key: string): Promise<T | null> {
    if (!client) return null;

    try {
        const data = await client.get(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        logger.error('Redis get error:', error);
        return null;
    }
}

export async function setCache(key: string, value: unknown, ttlSeconds = 3600): Promise<void> {
    if (!client) return;

    try {
        await client.setEx(key, ttlSeconds, JSON.stringify(value));
    } catch (error) {
        logger.error('Redis set error:', error);
    }
}

export async function deleteCache(pattern: string): Promise<void> {
    if (!client) return;

    try {
        const keys = await client.keys(pattern);
        if (keys.length > 0) {
            await client.del(keys);
        }
    } catch (error) {
        logger.error('Redis delete error:', error);
    }
}

export async function closeRedis(): Promise<void> {
    if (client) {
        await client.quit();
        client = null;
        logger.info('Redis client closed');
    }
}
