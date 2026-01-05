import dotenv from 'dotenv';

dotenv.config();

export const config = {
    // Application
    nodeEnv: process.env.NODE_ENV || 'development',
    appName: process.env.APP_NAME || 'OpenSatIntel',
    appVersion: process.env.APP_VERSION || '1.0.0',

    // Server
    host: process.env.API_HOST || '0.0.0.0',
    port: parseInt(process.env.API_PORT || '4000', 10),

    // CORS
    corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:3000').split(','),

    // Rate limiting
    rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10),
    rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),

    // Database
    databaseUrl: process.env.DATABASE_URL || 'postgresql://opensatintel:opensatintel@localhost:5432/opensatintel',

    // Redis
    redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',

    // External APIs
    earthdataUsername: process.env.EARTHDATA_USERNAME,
    earthdataPassword: process.env.EARTHDATA_PASSWORD,
    openskyUsername: process.env.OPENSKY_USERNAME,
    openskyPassword: process.env.OPENSKY_PASSWORD,
    cesiumIonToken: process.env.CESIUM_ION_ACCESS_TOKEN,

    // Geoprocessing
    geoprocessingUrl: process.env.GEOPROCESSING_URL || 'http://localhost:8000',

    // Logging
    logLevel: process.env.LOG_LEVEL || 'info',
};
