import { Router, Request, Response } from 'express';
import { logger } from '../config/logger';

const router = Router();

/**
 * GET /api/layers
 * List available data layers
 */
router.get('/', async (_req: Request, res: Response) => {
    try {
        const layers = [
            {
                id: 'oil_fields',
                name: 'Oil Fields',
                type: 'infrastructure',
                description: 'Oil extraction sites and wells',
                source: 'EIA / PDVSA',
            },
            {
                id: 'refineries',
                name: 'Refineries',
                type: 'infrastructure',
                description: 'Oil refineries and upgraders',
                source: 'EIA',
            },
            {
                id: 'pipelines',
                name: 'Pipelines',
                type: 'infrastructure',
                description: 'Oil and gas pipelines',
                source: 'EIA / OSM',
            },
            {
                id: 'ports',
                name: 'Ports & Terminals',
                type: 'infrastructure',
                description: 'Maritime ports and oil terminals',
                source: 'OSM / MarineCadastre',
            },
            {
                id: 'power_plants',
                name: 'Power Plants',
                type: 'infrastructure',
                description: 'Electricity generation facilities',
                source: 'WRI Global Power Plant Database',
            },
            {
                id: 'mining_zones',
                name: 'Mining Zones',
                type: 'infrastructure',
                description: 'Gold, iron, and mineral extraction sites',
                source: 'USGS / OSM',
            },
            {
                id: 'ships',
                name: 'Ship Tracking',
                type: 'tracking',
                description: 'AIS vessel positions',
                source: 'NOAA AIS Historical',
            },
            {
                id: 'aircraft',
                name: 'Aircraft Tracking',
                type: 'tracking',
                description: 'ADS-B aircraft positions',
                source: 'OpenSky Network',
            },
            {
                id: 'satellites',
                name: 'Satellite Overpasses',
                type: 'tracking',
                description: 'Predicted satellite observation windows',
                source: 'CelesTrak TLEs',
            },
            {
                id: 'nasa_gibs',
                name: 'NASA GIBS Imagery',
                type: 'imagery',
                description: 'MODIS/VIIRS true color imagery',
                source: 'NASA Earthdata',
            },
            {
                id: 'viirs_night',
                name: 'VIIRS Night Lights',
                type: 'imagery',
                description: 'Nighttime light intensity',
                source: 'NASA VIIRS',
            },
        ];

        res.json({
            success: true,
            data: layers,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching layers:', error);
        res.status(500).json({ error: 'Failed to fetch layers' });
    }
});

/**
 * GET /api/layers/:id/data
 * Get layer data for a specific region
 */
router.get('/:id/data', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { region, bbox, zoom } = req.query;

        // TODO: Implement layer data fetching based on layer type
        // This will connect to appropriate services (satellite, AIS, ADS-B, etc.)

        res.json({
            success: true,
            data: {
                layerId: id,
                region: region || 'global',
                message: 'Layer data endpoint - implementation pending',
                // GeoJSON features would go here
                features: [],
            },
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching layer data:', error);
        res.status(500).json({ error: 'Failed to fetch layer data' });
    }
});

export { router as layerRoutes };
