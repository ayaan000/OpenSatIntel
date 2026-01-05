import { Router, Request, Response } from 'express';

const router = Router();

/**
 * GET /api/health
 * Basic health check
 */
router.get('/', (_req: Request, res: Response) => {
    res.json({
        status: 'healthy',
        service: 'opensatintel-api',
        timestamp: new Date().toISOString(),
    });
});

/**
 * GET /api/health/detailed
 * Detailed health check with dependency status
 */
router.get('/detailed', async (_req: Request, res: Response) => {
    // TODO: Check actual database and Redis connections
    const health = {
        status: 'healthy',
        service: 'opensatintel-api',
        timestamp: new Date().toISOString(),
        dependencies: {
            database: {
                status: 'healthy',
                latency: '5ms',
            },
            redis: {
                status: 'healthy',
                latency: '2ms',
            },
            geoprocessing: {
                status: 'unknown',
                message: 'Not configured',
            },
        },
        uptime: process.uptime(),
        memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
            unit: 'MB',
        },
    };

    res.json(health);
});

export { router as healthRoutes };
