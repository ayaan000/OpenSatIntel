/**
 * Region Analyzer Registry
 * Central registry for all region analyzers
 */

import { IRegionAnalyzer } from './BaseRegionAnalyzer';
import { VenezuelaAnalyzer } from './VenezuelaAnalyzer';

// Registry of available analyzers
const analyzers: Map<string, IRegionAnalyzer> = new Map();

// Initialize analyzers
function initializeAnalyzers(): void {
    // Venezuela
    const venezuela = new VenezuelaAnalyzer();
    analyzers.set(venezuela.regionId, venezuela);

    // TODO: Add more regions as they are implemented
    // analyzers.set('cuba', new CubaAnalyzer());
    // analyzers.set('colombia', new ColombiaAnalyzer());
}

// Initialize on module load
initializeAnalyzers();

/**
 * Get analyzer for a specific region
 */
export function getRegionAnalyzer(regionId: string): IRegionAnalyzer | null {
    return analyzers.get(regionId) || null;
}

/**
 * Get list of available regions
 */
export function getAvailableRegions(): Array<{
    id: string;
    name: string;
    description: string;
    status: 'active' | 'planned';
}> {
    const activeRegions = Array.from(analyzers.values()).map(analyzer => ({
        id: analyzer.regionId,
        name: analyzer.name,
        description: `${analyzer.name} region analyzer`,
        status: 'active' as const,
    }));

    // Add planned regions
    const plannedRegions = [
        { id: 'cuba', name: 'Cuba', description: 'Cuba region analyzer', status: 'planned' as const },
        { id: 'iran', name: 'Iran', description: 'Iran region analyzer', status: 'planned' as const },
        { id: 'north_korea', name: 'North Korea', description: 'North Korea region analyzer', status: 'planned' as const },
    ];

    return [...activeRegions, ...plannedRegions];
}

/**
 * Check if a region is available
 */
export function hasRegion(regionId: string): boolean {
    return analyzers.has(regionId);
}
