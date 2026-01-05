/**
 * Region Analyzer Interface
 * Base interface for all region analyzers
 */

import type {
    BoundingBox,
    Coordinates,
    AreaOfInterest,
    InfrastructureEntity,
    LayerConfig,
    Report,
    ReportType,
    DateRange,
    ChangeDetectionResult,
} from '../types';

/**
 * Region information returned by getRegionInfo()
 */
export interface RegionInfo {
    id: string;
    name: string;
    code: string;
    bounds: BoundingBox;
    center: Coordinates;
    timezone: string;
    layers: LayerConfig[];
    stats: Record<string, number>;
}

/**
 * Report generation options
 */
export interface ReportOptions {
    type: ReportType;
    dateRange: DateRange;
    areaOfInterest?: string;
    layers?: string[];
    includeImagery?: boolean;
    confidenceThreshold?: number;
}

/**
 * Base interface for all region analyzers
 */
export interface IRegionAnalyzer {
    // Region identification
    readonly regionId: string;
    readonly name: string;

    // Core methods
    getRegionInfo(): RegionInfo;
    getBounds(): BoundingBox;
    getCenter(): Coordinates;

    // Infrastructure
    getInfrastructure(type?: string): InfrastructureEntity[];
    getInfrastructureById(id: string): InfrastructureEntity | null;

    // Areas of Interest
    getAreasOfInterest(): AreaOfInterest[];
    getAreaOfInterestById(id: string): AreaOfInterest | null;

    // Layers
    getLayers(): LayerConfig[];
    getLayerById(id: string): LayerConfig | null;

    // Analysis (placeholders for future implementation)
    runChangeAnalysis(dateRange: DateRange): Promise<ChangeDetectionResult>;

    // Reporting
    generateReport(options: ReportOptions): Promise<Report>;
}

/**
 * Abstract base class with common functionality
 */
export abstract class BaseRegionAnalyzer implements IRegionAnalyzer {
    abstract readonly regionId: string;
    abstract readonly name: string;

    abstract getRegionInfo(): RegionInfo;
    abstract getBounds(): BoundingBox;
    abstract getCenter(): Coordinates;
    abstract getInfrastructure(type?: string): InfrastructureEntity[];
    abstract getAreasOfInterest(): AreaOfInterest[];
    abstract getLayers(): LayerConfig[];

    getInfrastructureById(id: string): InfrastructureEntity | null {
        const all = this.getInfrastructure();
        return all.find(e => e.id === id) || null;
    }

    getAreaOfInterestById(id: string): AreaOfInterest | null {
        const all = this.getAreasOfInterest();
        return all.find(a => a.id === id) || null;
    }

    getLayerById(id: string): LayerConfig | null {
        const all = this.getLayers();
        return all.find(l => l.id === id) || null;
    }

    /**
     * Run change detection analysis
     * TODO: Implement with geoprocessing service integration
     */
    async runChangeAnalysis(dateRange: DateRange): Promise<ChangeDetectionResult> {
        return {
            id: `change-${Date.now()}`,
            regionId: this.regionId,
            timeRange: dateRange,
            changes: [],
            summary: 'Change detection not yet implemented',
            confidence: 0,
        };
    }

    /**
     * Generate a report for this region
     * TODO: Implement with report engine integration
     */
    async generateReport(options: ReportOptions): Promise<Report> {
        return {
            id: `report-${Date.now()}`,
            regionId: this.regionId,
            type: options.type,
            title: `${this.name} ${options.type.replace(/_/g, ' ')} Report`,
            generatedAt: new Date().toISOString(),
            parameters: {
                dateRange: options.dateRange,
                areaOfInterest: options.areaOfInterest,
                layers: options.layers,
            },
            sections: [],
            confidence: {
                overall: 0,
                factors: [],
                caveats: ['Report generation not yet implemented'],
            },
            sources: [],
        };
    }
}
