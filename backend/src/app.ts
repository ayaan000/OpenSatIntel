import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { config } from './config/environment';
import { logger } from './config/logger';
import { regionRoutes } from './routes/regions';
import { layerRoutes } from './routes/layers';
import { reportRoutes } from './routes/reports';
import { trackingRoutes } from './routes/tracking';
import { healthRoutes } from './routes/health';

// Create Express application
const app: Application = express();

// =============================================================================
// MIDDLEWARE
// =============================================================================

// Security middleware
app.use(helmet());
app.use(cors({
    origin: config.corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: config.rateLimitWindowMs,
    max: config.rateLimitMax,
    message: { error: 'Too many requests, please try again later.' },
});
app.use(limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Compression
app.use(compression());

// Request logging
app.use((req: Request, _res: Response, next: NextFunction) => {
    logger.info(`${req.method} ${req.path}`, {
        query: req.query,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
    });
    next();
});

// =============================================================================
// ROUTES
// =============================================================================

// API Routes
app.use('/api/health', healthRoutes);
app.use('/api/regions', regionRoutes);
app.use('/api/layers', layerRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/tracking', trackingRoutes);

// Root endpoint
app.get('/', (_req: Request, res: Response) => {
    res.json({
        name: 'OpenSatIntel API',
        version: config.appVersion,
        status: 'operational',
        documentation: '/api/docs',
    });
});

// API documentation placeholder
app.get('/api/docs', (_req: Request, res: Response) => {
    res.json({
        message: 'API Documentation',
        endpoints: {
            regions: {
                'GET /api/regions': 'List all available regions',
                'GET /api/regions/:id': 'Get region details',
                'GET /api/regions/:id/infrastructure': 'Get infrastructure data',
                'GET /api/regions/:id/aois': 'Get areas of interest',
            },
            layers: {
                'GET /api/layers': 'List available data layers',
                'GET /api/layers/:id/data': 'Get layer data for region',
            },
            tracking: {
                'GET /api/tracking/ships': 'Get ship positions in region',
                'GET /api/tracking/aircraft': 'Get aircraft positions in region',
                'GET /api/tracking/satellites': 'Get satellite positions',
            },
            reports: {
                'GET /api/reports': 'List generated reports',
                'POST /api/reports/generate': 'Generate new report',
                'GET /api/reports/:id': 'Get report details',
            },
        },
    });
});

// =============================================================================
// ERROR HANDLING
// =============================================================================

// 404 handler
app.use((_req: Request, res: Response) => {
    res.status(404).json({
        error: 'Not Found',
        message: 'The requested resource does not exist',
    });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    logger.error('Unhandled error:', err);

    res.status(500).json({
        error: 'Internal Server Error',
        message: config.nodeEnv === 'development' ? err.message : 'An unexpected error occurred',
    });
});

export { app };
