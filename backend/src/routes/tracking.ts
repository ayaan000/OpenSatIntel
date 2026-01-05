import { Router, Request, Response } from 'express';
import { logger } from '../config/logger';
import { ShipTrackingService } from '../services/ShipTrackingService';
import { AircraftTrackingService } from '../services/AircraftTrackingService';
import { SatelliteTrackingService } from '../services/SatelliteTrackingService';

const router = Router();

// Initialize tracking services
const shipService = new ShipTrackingService();
const aircraftService = new AircraftTrackingService();
const satelliteService = new SatelliteTrackingService();

/**
 * GET /api/tracking/ships
 * Get ship positions in a region
 */
router.get('/ships', async (req: Request, res: Response) => {
    try {
        const { region, bbox, limit = 100 } = req.query;

        const positions = await shipService.getPositions({
            regionId: region as string,
            bbox: bbox as string,
            limit: Number(limit),
        });

        res.json({
            success: true,
            data: positions,
            count: positions.length,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching ship positions:', error);
        res.status(500).json({ error: 'Failed to fetch ship positions' });
    }
});

/**
 * GET /api/tracking/ships/:mmsi
 * Get ship details by MMSI
 */
router.get('/ships/:mmsi', async (req: Request, res: Response) => {
    try {
        const { mmsi } = req.params;

        const ship = await shipService.getShipDetails(mmsi);

        if (!ship) {
            return res.status(404).json({ error: 'Ship not found' });
        }

        res.json({
            success: true,
            data: ship,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching ship details:', error);
        res.status(500).json({ error: 'Failed to fetch ship details' });
    }
});

/**
 * GET /api/tracking/aircraft
 * Get aircraft positions in a region
 */
router.get('/aircraft', async (req: Request, res: Response) => {
    try {
        const { region, bbox, limit = 100 } = req.query;

        const positions = await aircraftService.getPositions({
            regionId: region as string,
            bbox: bbox as string,
            limit: Number(limit),
        });

        res.json({
            success: true,
            data: positions,
            count: positions.length,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching aircraft positions:', error);
        res.status(500).json({ error: 'Failed to fetch aircraft positions' });
    }
});

/**
 * GET /api/tracking/aircraft/:icao24
 * Get aircraft details by ICAO24
 */
router.get('/aircraft/:icao24', async (req: Request, res: Response) => {
    try {
        const { icao24 } = req.params;

        const aircraft = await aircraftService.getAircraftDetails(icao24);

        if (!aircraft) {
            return res.status(404).json({ error: 'Aircraft not found' });
        }

        res.json({
            success: true,
            data: aircraft,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching aircraft details:', error);
        res.status(500).json({ error: 'Failed to fetch aircraft details' });
    }
});

/**
 * GET /api/tracking/satellites
 * Get satellite positions
 */
router.get('/satellites', async (req: Request, res: Response) => {
    try {
        const { category, above } = req.query;

        const positions = await satelliteService.getPositions({
            category: category as string,
            aboveLocation: above as string,
        });

        res.json({
            success: true,
            data: positions,
            count: positions.length,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching satellite positions:', error);
        res.status(500).json({ error: 'Failed to fetch satellite positions' });
    }
});

/**
 * GET /api/tracking/satellites/:noradId
 * Get satellite details by NORAD ID
 */
router.get('/satellites/:noradId', async (req: Request, res: Response) => {
    try {
        const { noradId } = req.params;

        const satellite = await satelliteService.getSatelliteDetails(Number(noradId));

        if (!satellite) {
            return res.status(404).json({ error: 'Satellite not found' });
        }

        res.json({
            success: true,
            data: satellite,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching satellite details:', error);
        res.status(500).json({ error: 'Failed to fetch satellite details' });
    }
});

/**
 * GET /api/tracking/satellites/:noradId/overpasses
 * Get satellite overpass predictions for a location
 */
router.get('/satellites/:noradId/overpasses', async (req: Request, res: Response) => {
    try {
        const { noradId } = req.params;
        const { lat, lon, days = 7 } = req.query;

        if (!lat || !lon) {
            return res.status(400).json({ error: 'Missing required query params: lat, lon' });
        }

        const overpasses = await satelliteService.getOverpasses(
            Number(noradId),
            { latitude: Number(lat), longitude: Number(lon) },
            Number(days)
        );

        res.json({
            success: true,
            data: overpasses,
            count: overpasses.length,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching overpasses:', error);
        res.status(500).json({ error: 'Failed to fetch satellite overpasses' });
    }
});

export { router as trackingRoutes };
