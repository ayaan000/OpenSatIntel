import { Router, Request, Response } from 'express';
import { getRegionAnalyzer, getAvailableRegions } from '../regions/registry';
import { logger } from '../config/logger';
import { getCache, setCache } from '../config/redis';

const router = Router();

/**
 * GET /api/regions
 * List all available regions
 */
router.get('/', async (_req: Request, res: Response) => {
    try {
        const cacheKey = 'regions:list';
        const cached = await getCache(cacheKey);

        if (cached) {
            return res.json(cached);
        }

        const regions = getAvailableRegions();
        const response = {
            success: true,
            data: regions,
            timestamp: new Date().toISOString(),
        };

        await setCache(cacheKey, response, 3600);
        res.json(response);
    } catch (error) {
        logger.error('Error fetching regions:', error);
        res.status(500).json({ error: 'Failed to fetch regions' });
    }
});

/**
 * GET /api/regions/:id
 * Get region details
 */
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const analyzer = getRegionAnalyzer(id);

        if (!analyzer) {
            return res.status(404).json({ error: 'Region not found' });
        }

        const regionData = analyzer.getRegionInfo();
        res.json({
            success: true,
            data: regionData,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching region:', error);
        res.status(500).json({ error: 'Failed to fetch region details' });
    }
});

/**
 * GET /api/regions/:id/infrastructure
 * Get infrastructure data for a region
 */
router.get('/:id/infrastructure', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { type } = req.query;

        const analyzer = getRegionAnalyzer(id);
        if (!analyzer) {
            return res.status(404).json({ error: 'Region not found' });
        }

        const infrastructure = analyzer.getInfrastructure(type as string | undefined);
        res.json({
            success: true,
            data: infrastructure,
            count: infrastructure.length,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching infrastructure:', error);
        res.status(500).json({ error: 'Failed to fetch infrastructure data' });
    }
});

/**
 * GET /api/regions/:id/aois
 * Get areas of interest for a region
 */
router.get('/:id/aois', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const analyzer = getRegionAnalyzer(id);

        if (!analyzer) {
            return res.status(404).json({ error: 'Region not found' });
        }

        const aois = analyzer.getAreasOfInterest();
        res.json({
            success: true,
            data: aois,
            count: aois.length,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching AOIs:', error);
        res.status(500).json({ error: 'Failed to fetch areas of interest' });
    }
});

/**
 * GET /api/regions/:id/bounds
 * Get bounding box for a region
 */
router.get('/:id/bounds', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const analyzer = getRegionAnalyzer(id);

        if (!analyzer) {
            return res.status(404).json({ error: 'Region not found' });
        }

        const bounds = analyzer.getBounds();
        res.json({
            success: true,
            data: bounds,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Error fetching bounds:', error);
        res.status(500).json({ error: 'Failed to fetch region bounds' });
    }
});

export { router as regionRoutes };
