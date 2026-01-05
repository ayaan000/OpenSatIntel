# System Architecture

## Overview

OpenSatIntel follows a microservices architecture with clear separation between presentation, business logic, and data layers.

## Component Diagram

```
┌────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER                                   │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────────────┐ │
│  │   CesiumJS      │  │   MapLibre GL   │  │      React Components       │ │
│  │   3D Globe      │  │   2D Maps       │  │   Dashboard, Reports, etc   │ │
│  └────────┬────────┘  └────────┬────────┘  └──────────────┬──────────────┘ │
│           │                    │                           │                │
│           └────────────────────┴───────────────────────────┘                │
│                                    │                                        │
│                          ┌─────────▼─────────┐                              │
│                          │   Next.js App     │                              │
│                          │   (SSR + Client)  │                              │
│                          └─────────┬─────────┘                              │
│                                    │                                        │
└────────────────────────────────────┼────────────────────────────────────────┘
                                     │ HTTP/REST
┌────────────────────────────────────┼────────────────────────────────────────┐
│                              API GATEWAY                                    │
├────────────────────────────────────┼────────────────────────────────────────┤
│                          ┌─────────▼─────────┐                              │
│                          │   Express.js      │                              │
│                          │   API Gateway     │                              │
│                          └─────────┬─────────┘                              │
│                                    │                                        │
│    ┌───────────────────────────────┼───────────────────────────────┐        │
│    │                               │                               │        │
│    ▼                               ▼                               ▼        │
│ ┌──────────────┐           ┌──────────────┐           ┌──────────────┐     │
│ │   /regions   │           │   /layers    │           │   /reports   │     │
│ │   Endpoints  │           │   Endpoints  │           │   Endpoints  │     │
│ └──────┬───────┘           └──────┬───────┘           └──────┬───────┘     │
│        │                          │                          │              │
│        └──────────────────────────┼──────────────────────────┘              │
│                                   │                                         │
│                          ┌────────▼────────┐                                │
│                          │  Region         │                                │
│                          │  Analyzers      │                                │
│                          │  (Venezuela,etc)│                                │
│                          └────────┬────────┘                                │
│                                   │                                         │
└───────────────────────────────────┼─────────────────────────────────────────┘
                                    │ HTTP/gRPC
┌───────────────────────────────────┼─────────────────────────────────────────┐
│                          PROCESSING LAYER                                   │
├───────────────────────────────────┼─────────────────────────────────────────┤
│                          ┌────────▼────────┐                                │
│                          │   FastAPI       │                                │
│                          │   Geoprocessing │                                │
│                          └────────┬────────┘                                │
│                                   │                                         │
│    ┌──────────────────────────────┼──────────────────────────────┐          │
│    │                              │                              │          │
│    ▼                              ▼                              ▼          │
│ ┌──────────────┐          ┌──────────────┐          ┌──────────────┐       │
│ │  Ingestion   │          │   Analysis   │          │    Change    │       │
│ │  Pipelines   │          │   Modules    │          │  Detection   │       │
│ │              │          │              │          │              │       │
│ │ - Sentinel   │          │ - Infra      │          │ - Temporal   │       │
│ │ - Landsat    │          │ - Nightlight │          │ - Spectral   │       │
│ │ - NASA GIBS  │          │ - Shipping   │          │              │       │
│ │ - AIS/ADS-B  │          │              │          │              │       │
│ └──────────────┘          └──────────────┘          └──────────────┘       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
┌───────────────────────────────────┼─────────────────────────────────────────┐
│                            DATA LAYER                                       │
├───────────────────────────────────┼─────────────────────────────────────────┤
│                                   │                                         │
│    ┌──────────────────────────────┼──────────────────────────────┐          │
│    │                              │                              │          │
│    ▼                              ▼                              ▼          │
│ ┌──────────────┐          ┌──────────────┐          ┌──────────────┐       │
│ │  PostgreSQL  │          │    Redis     │          │   GeoJSON    │       │
│ │  + PostGIS   │          │    Cache     │          │   Configs    │       │
│ │              │          │              │          │              │       │
│ │ - Regions    │          │ - Tile Cache │          │ - AOI Bounds │       │
│ │ - Infra      │          │ - Sessions   │          │ - Layer Defs │       │
│ │ - Tracking   │          │ - Jobs       │          │ - Seeds      │       │
│ │ - Imagery    │          │              │          │              │       │
│ └──────────────┘          └──────────────┘          └──────────────┘       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    │
┌───────────────────────────────────┼─────────────────────────────────────────┐
│                        EXTERNAL DATA SOURCES                                │
├───────────────────────────────────┼─────────────────────────────────────────┤
│                                   │                                         │
│    ┌────────────────────┬─────────┴─────────┬────────────────────┐          │
│    │                    │                   │                    │          │
│    ▼                    ▼                   ▼                    ▼          │
│ ┌────────┐        ┌──────────┐        ┌──────────┐        ┌──────────┐     │
│ │  NASA  │        │   ESA    │        │   NOAA   │        │ CelesTrak│     │
│ │  GIBS  │        │ Sentinel │        │   AIS    │        │   TLEs   │     │
│ └────────┘        └──────────┘        └──────────┘        └──────────┘     │
│                                                                             │
│ ┌────────┐        ┌──────────┐        ┌──────────┐                         │
│ │OpenSky │        │   EIA    │        │   USGS   │                         │
│ │ ADS-B  │        │  Energy  │        │ Minerals │                         │
│ └────────┘        └──────────┘        └──────────┘                         │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Region Analyzer Pattern

Each region follows a pluggable analyzer pattern:

```typescript
interface IRegionAnalyzer {
  // Region identification
  readonly regionId: string;
  readonly name: string;
  readonly bounds: BoundingBox;

  // Layer management
  getInfrastructureLayers(): InfrastructureLayer[];
  getDynamicLayers(): DynamicLayer[];
  getImageryLayers(): ImageryLayer[];

  // Analysis hooks
  runChangeAnalysis(timeRange: TimeRange): Promise<ChangeReport>;
  generateReport(options: ReportOptions): Promise<Report>;

  // AOI management
  getAreasOfInterest(): AreaOfInterest[];
  addAreaOfInterest(aoi: AreaOfInterest): void;
}
```

## Data Flow

### Satellite Imagery Ingestion
```
NASA GIBS API → Ingestion Pipeline → Tile Processing → PostGIS Storage → Tile Cache → Frontend
```

### Real-time Tracking
```
AIS/ADS-B Feed → Stream Processor → Position Validation → Database → WebSocket → Globe Visualization
```

### Report Generation
```
Analysis Request → Region Analyzer → Data Aggregation → Template Engine → Markdown → PDF Renderer
```

## Database Schema Overview

```
regions
├── id, name, bounds (geometry)
├── config (jsonb)
└── created_at, updated_at

infrastructure
├── id, region_id, type
├── name, location (geometry)
├── properties (jsonb)
└── source, confidence, timestamp

tracking_positions
├── id, entity_type (ship/aircraft/satellite)
├── entity_id, position (geometry)
├── altitude, heading, speed
└── timestamp, source

imagery_metadata
├── id, source, region_id
├── bounds (geometry), resolution
├── acquisition_time
├── cloud_cover, processing_level
└── storage_path

reports
├── id, region_id, type
├── generated_at, parameters (jsonb)
├── markdown_content, pdf_path
└── confidence_score
```

## Security Considerations

1. **No PII Storage**: System does not store personally identifiable information
2. **Rate Limiting**: All external API calls are rate-limited
3. **Audit Logging**: All queries and reports are logged with timestamps
4. **Data Provenance**: Every data point includes source attribution

## Scaling Strategy

- **Horizontal Scaling**: Stateless API and processing services
- **Tile Caching**: Redis-based tile cache with TTL
- **Job Queue**: Background processing for heavy analysis
- **Database Partitioning**: Time-based partitioning for tracking data
