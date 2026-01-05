import { app } from './app';
import { config } from './config/environment';
import { logger } from './config/logger';
import { initializeDatabase } from './config/database';
import { initializeRedis } from './config/redis';

async function startServer(): Promise<void> {
    try {
        // Initialize database connection
        logger.info('Connecting to database...');
        await initializeDatabase();
        logger.info('Database connected successfully');

        // Initialize Redis connection
        logger.info('Connecting to Redis...');
        await initializeRedis();
        logger.info('Redis connected successfully');

        // Start HTTP server
        const server = app.listen(config.port, config.host, () => {
            logger.info(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   🛰️  OpenSatIntel API Server                                 ║
║                                                               ║
║   Environment: ${config.nodeEnv.padEnd(45)}║
║   Host:        ${config.host.padEnd(45)}║
║   Port:        ${String(config.port).padEnd(45)}║
║   URL:         http://${config.host}:${config.port}${' '.repeat(33 - String(config.port).length)}║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
      `);
        });

        // Graceful shutdown
        const shutdown = async (signal: string) => {
            logger.info(`${signal} received, shutting down gracefully...`);

            server.close(() => {
                logger.info('HTTP server closed');
                process.exit(0);
            });

            // Force close after 10 seconds
            setTimeout(() => {
                logger.error('Forced shutdown after timeout');
                process.exit(1);
            }, 10000);
        };

        process.on('SIGTERM', () => shutdown('SIGTERM'));
        process.on('SIGINT', () => shutdown('SIGINT'));

    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
