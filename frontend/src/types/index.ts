/**
 * OpenSatIntel Type Definitions
 * Core types for geospatial intelligence platform
 */

// =============================================================================
// GEOGRAPHIC TYPES
// =============================================================================

export interface Coordinates {
    latitude: number;
    longitude: number;
}

export interface BoundingBox {
    north: number;
    south: number;
    east: number;
    west: number;
}

export interface GeoJSONPoint {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
}

export interface GeoJSONPolygon {
    type: 'Polygon';
    coordinates: [number, number][][];
}

export interface GeoJSONFeature<T = Record<string, unknown>> {
    type: 'Feature';
    geometry: GeoJSONPoint | GeoJSONPolygon;
    properties: T;
}

export interface GeoJSONFeatureCollection<T = Record<string, unknown>> {
    type: 'FeatureCollection';
    features: GeoJSONFeature<T>[];
}

// =============================================================================
// REGION TYPES
// =============================================================================

export interface Region {
    id: string;
    name: string;
    code: string;
    bounds: BoundingBox;
    center: Coordinates;
    timezone: string;
    config: RegionConfig;
}

export interface RegionConfig {
    defaultZoom: number;
    layers: LayerConfig[];
    dataSources: DataSourceConfig[];
    reportTypes: string[];
}

export interface AreaOfInterest {
    id: string;
    name: string;
    type: AOIType;
    geometry: GeoJSONPolygon;
    description?: string;
    priority: number;
}

export type AOIType =
    | 'oil_field'
    | 'refinery'
    | 'port'
    | 'pipeline_corridor'
    | 'power_plant'
    | 'mining_zone'
    | 'urban_area'
    | 'military'
    | 'custom';

// =============================================================================
// INFRASTRUCTURE TYPES
// =============================================================================

export interface InfrastructureEntity {
    id: string;
    type: InfrastructureType;
    name: string;
    location: GeoJSONPoint;
    properties: Record<string, unknown>;
    source: DataSource;
    confidence: number;
    lastUpdated: string; // ISO timestamp
}

export type InfrastructureType =
    | 'oil_field'
    | 'refinery'
    | 'pipeline'
    | 'port'
    | 'terminal'
    | 'power_plant'
    | 'substation'
    | 'mining_site'
    | 'storage_facility';

export interface OilField extends InfrastructureEntity {
    type: 'oil_field';
    properties: {
        basin?: string;
        operator?: string;
        productionMbpd?: number;
        status: 'active' | 'inactive' | 'reduced' | 'unknown';
        reserves?: number;
    };
}

export interface Refinery extends InfrastructureEntity {
    type: 'refinery';
    properties: {
        operator?: string;
        capacityBpd?: number;
        products?: string[];
        status: 'operational' | 'reduced' | 'offline' | 'unknown';
    };
}

export interface Pipeline extends InfrastructureEntity {
    type: 'pipeline';
    properties: {
        operator?: string;
        product: 'oil' | 'gas' | 'refined' | 'mixed';
        diameterInches?: number;
        lengthKm?: number;
        status: 'active' | 'inactive' | 'unknown';
    };
}

export interface Port extends InfrastructureEntity {
    type: 'port';
    properties: {
        portType: 'oil_terminal' | 'container' | 'bulk' | 'mixed';
        operator?: string;
        berthCount?: number;
        maxDraftM?: number;
    };
}

export interface PowerPlant extends InfrastructureEntity {
    type: 'power_plant';
    properties: {
        fuelType: 'hydro' | 'gas' | 'oil' | 'coal' | 'solar' | 'wind' | 'nuclear';
        capacityMw?: number;
        operator?: string;
        status: 'operational' | 'reduced' | 'offline' | 'unknown';
    };
}

export interface MiningSite extends InfrastructureEntity {
    type: 'mining_site';
    properties: {
        mineral: 'gold' | 'iron' | 'bauxite' | 'diamonds' | 'other';
        miningType: 'open_pit' | 'underground' | 'alluvial';
        status: 'active' | 'inactive' | 'reduced' | 'unknown';
    };
}

// =============================================================================
// TRACKING TYPES
// =============================================================================

export interface TrackingEntity {
    id: string;
    entityType: TrackingEntityType;
    position: Coordinates;
    altitude?: number;
    heading?: number;
    speed?: number;
    timestamp: string;
    source: DataSource;
}

export type TrackingEntityType = 'ship' | 'aircraft' | 'satellite';

export interface ShipPosition extends TrackingEntity {
    entityType: 'ship';
    mmsi: string;
    imo?: string;
    name?: string;
    callsign?: string;
    shipType?: string;
    destination?: string;
    eta?: string;
    draught?: number;
    status: number; // AIS navigation status
}

export interface AircraftPosition extends TrackingEntity {
    entityType: 'aircraft';
    icao24: string;
    callsign?: string;
    originCountry: string;
    onGround: boolean;
    velocity?: number;
    verticalRate?: number;
    squawk?: string;
}

export interface SatellitePosition extends TrackingEntity {
    entityType: 'satellite';
    noradId: number;
    name: string;
    catalogNumber: string;
    inclination: number;
    period: number;
    apogee: number;
    perigee: number;
    tle?: TwoLineElement;
}

export interface TwoLineElement {
    line1: string;
    line2: string;
    epoch: string;
}

// =============================================================================
// IMAGERY TYPES
// =============================================================================

export interface ImageryMetadata {
    id: string;
    source: ImagerySource;
    regionId: string;
    bounds: BoundingBox;
    acquisitionTime: string;
    cloudCover?: number;
    resolution: number;
    bands?: string[];
    processingLevel: string;
    storagePath?: string;
    thumbnailUrl?: string;
}

export type ImagerySource =
    | 'nasa_gibs'
    | 'sentinel2'
    | 'landsat8'
    | 'landsat9'
    | 'modis'
    | 'viirs';

export interface ImageryLayer {
    id: string;
    name: string;
    source: ImagerySource;
    product: string;
    visible: boolean;
    opacity: number;
    dateRange?: DateRange;
}

// =============================================================================
// LAYER TYPES
// =============================================================================

export interface LayerConfig {
    id: string;
    name: string;
    type: LayerType;
    visible: boolean;
    opacity: number;
    style?: LayerStyle;
    source?: DataSourceConfig;
}

export type LayerType =
    | 'infrastructure'
    | 'tracking'
    | 'imagery'
    | 'boundary'
    | 'heatmap'
    | 'vector';

export interface LayerStyle {
    color?: string;
    fillColor?: string;
    strokeWidth?: number;
    icon?: string;
    radius?: number;
}

// =============================================================================
// DATA SOURCE TYPES
// =============================================================================

export interface DataSource {
    name: string;
    type: string;
    retrievedAt: string;
    url?: string;
}

export interface DataSourceConfig {
    id: string;
    name: string;
    type: DataSourceType;
    endpoint?: string;
    updateInterval?: number; // seconds
    credentials?: string; // env var name
}

export type DataSourceType =
    | 'nasa_gibs'
    | 'sentinel'
    | 'landsat'
    | 'celestrak'
    | 'opensky'
    | 'ais'
    | 'eia'
    | 'osm'
    | 'custom';

// =============================================================================
// REPORT TYPES
// =============================================================================

export interface Report {
    id: string;
    regionId: string;
    type: ReportType;
    title: string;
    generatedAt: string;
    parameters: ReportParameters;
    sections: ReportSection[];
    confidence: ConfidenceAssessment;
    sources: DataSource[];
}

export type ReportType =
    | 'infrastructure_status'
    | 'energy_production'
    | 'maritime_activity'
    | 'aviation_activity'
    | 'change_detection'
    | 'custom';

export interface ReportParameters {
    dateRange: DateRange;
    areaOfInterest?: string;
    layers?: string[];
    customParams?: Record<string, unknown>;
}

export interface ReportSection {
    id: string;
    title: string;
    type: 'text' | 'map' | 'chart' | 'table' | 'image';
    content: unknown;
    order: number;
}

export interface ConfidenceAssessment {
    overall: number; // 0-100
    factors: ConfidenceFactor[];
    caveats: string[];
}

export interface ConfidenceFactor {
    name: string;
    score: number;
    reason: string;
}

// =============================================================================
// ANALYSIS TYPES
// =============================================================================

export interface ChangeDetectionResult {
    id: string;
    regionId: string;
    timeRange: DateRange;
    changes: DetectedChange[];
    summary: string;
    confidence: number;
}

export interface DetectedChange {
    id: string;
    location: Coordinates;
    changeType: ChangeType;
    beforeDate: string;
    afterDate: string;
    magnitude: number;
    description: string;
    imagery?: {
        before: string;
        after: string;
    };
}

export type ChangeType =
    | 'construction'
    | 'destruction'
    | 'expansion'
    | 'reduction'
    | 'activity_increase'
    | 'activity_decrease'
    | 'unknown';

// =============================================================================
// UTILITY TYPES
// =============================================================================

export interface DateRange {
    start: string; // ISO date
    end: string;   // ISO date
}

export interface TimeRange {
    start: Date;
    end: Date;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: ApiError;
    timestamp: string;
}

export interface ApiError {
    code: string;
    message: string;
    details?: Record<string, unknown>;
}

// =============================================================================
// STATE TYPES
// =============================================================================

export interface MapState {
    center: Coordinates;
    zoom: number;
    bearing: number;
    pitch: number;
}

export interface ViewerState {
    activeRegion: string | null;
    layers: LayerConfig[];
    selectedEntity: InfrastructureEntity | TrackingEntity | null;
    timeRange: DateRange;
    mapMode: '2d' | '3d';
}
