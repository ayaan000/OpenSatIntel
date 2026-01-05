import { Pool, PoolClient } from 'pg';
import { config } from './environment';
import { logger } from './logger';

let pool: Pool | null = null;

export async function initializeDatabase(): Promise<void> {
    try {
        pool = new Pool({
            connectionString: config.databaseUrl,
            max: 20,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 2000,
        });

        // Test connection
        const client = await pool.connect();
        await client.query('SELECT NOW()');
        client.release();

        logger.info('Database pool initialized');
    } catch (error) {
        logger.warn('Database connection failed, running in offline mode:', error);
        // Don't throw - allow app to run without database for development
    }
}

export async function getClient(): Promise<PoolClient> {
    if (!pool) {
        throw new Error('Database pool not initialized');
    }
    return pool.connect();
}

export async function query<T>(sql: string, params?: unknown[]): Promise<T[]> {
    if (!pool) {
        logger.warn('Database not available, returning empty result');
        return [];
    }

    const client = await pool.connect();
    try {
        const result = await client.query(sql, params);
        return result.rows as T[];
    } finally {
        client.release();
    }
}

export async function closeDatabase(): Promise<void> {
    if (pool) {
        await pool.end();
        pool = null;
        logger.info('Database pool closed');
    }
}
