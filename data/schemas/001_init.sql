-- OpenSatIntel Database Schema
-- PostgreSQL + PostGIS

-- =============================================================================
-- EXTENSIONS
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS postgis_topology;
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- =============================================================================
-- REGIONS
-- =============================================================================

CREATE TABLE IF NOT EXISTS regions (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(10) NOT NULL,
    bounds GEOMETRY(POLYGON, 4326) NOT NULL,
    center GEOMETRY(POINT, 4326) NOT NULL,
    timezone VARCHAR(50) NOT NULL,
    config JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_regions_bounds ON regions USING GIST (bounds);
CREATE INDEX idx_regions_code ON regions (code);


-- =============================================================================
-- AREAS OF INTEREST
-- =============================================================================

CREATE TABLE IF NOT EXISTS areas_of_interest (
    id VARCHAR(50) PRIMARY KEY,
    region_id VARCHAR(50) NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    geometry GEOMETRY(POLYGON, 4326) NOT NULL,
    description TEXT,
    priority INTEGER DEFAULT 1,
    properties JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_aoi_region ON areas_of_interest (region_id);
CREATE INDEX idx_aoi_geometry ON areas_of_interest USING GIST (geometry);
CREATE INDEX idx_aoi_type ON areas_of_interest (type);


-- =============================================================================
-- INFRASTRUCTURE
-- =============================================================================

CREATE TABLE IF NOT EXISTS infrastructure (
    id VARCHAR(50) PRIMARY KEY,
    region_id VARCHAR(50) NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    location GEOMETRY(POINT, 4326) NOT NULL,
    geometry GEOMETRY(GEOMETRY, 4326),
    properties JSONB DEFAULT '{}',
    source_name VARCHAR(100) NOT NULL,
    source_type VARCHAR(50) NOT NULL,
    source_url TEXT,
    confidence DECIMAL(3, 2) DEFAULT 0.80,
    last_observed TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_infrastructure_region ON infrastructure (region_id);
CREATE INDEX idx_infrastructure_location ON infrastructure USING GIST (location);
CREATE INDEX idx_infrastructure_type ON infrastructure (type);
CREATE INDEX idx_infrastructure_name ON infrastructure USING GIN (name gin_trgm_ops);


-- =============================================================================
-- TRACKING - SHIPS
-- =============================================================================

CREATE TABLE IF NOT EXISTS ship_positions (
    id BIGSERIAL PRIMARY KEY,
    mmsi VARCHAR(20) NOT NULL,
    imo VARCHAR(20),
    name VARCHAR(255),
    callsign VARCHAR(20),
    ship_type VARCHAR(100),
    position GEOMETRY(POINT, 4326) NOT NULL,
    heading DECIMAL(5, 2),
    speed DECIMAL(6, 2),
    course DECIMAL(5, 2),
    status INTEGER,
    destination VARCHAR(255),
    eta TIMESTAMP WITH TIME ZONE,
    draught DECIMAL(4, 2),
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    source_name VARCHAR(100) DEFAULT 'AIS',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_ship_positions_mmsi ON ship_positions (mmsi);
CREATE INDEX idx_ship_positions_timestamp ON ship_positions (timestamp);
CREATE INDEX idx_ship_positions_position ON ship_positions USING GIST (position);

-- Partition by time for performance
-- CREATE TABLE ship_positions_2024_01 PARTITION OF ship_positions
--     FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');


-- =============================================================================
-- TRACKING - AIRCRAFT
-- =============================================================================

CREATE TABLE IF NOT EXISTS aircraft_positions (
    id BIGSERIAL PRIMARY KEY,
    icao24 VARCHAR(10) NOT NULL,
    callsign VARCHAR(20),
    origin_country VARCHAR(100),
    position GEOMETRY(POINT, 4326) NOT NULL,
    altitude DECIMAL(10, 2),
    heading DECIMAL(5, 2),
    velocity DECIMAL(8, 2),
    vertical_rate DECIMAL(8, 2),
    on_ground BOOLEAN DEFAULT FALSE,
    squawk VARCHAR(10),
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    source_name VARCHAR(100) DEFAULT 'OpenSky',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_aircraft_positions_icao24 ON aircraft_positions (icao24);
CREATE INDEX idx_aircraft_positions_timestamp ON aircraft_positions (timestamp);
CREATE INDEX idx_aircraft_positions_position ON aircraft_positions USING GIST (position);


-- =============================================================================
-- TRACKING - SATELLITES
-- =============================================================================

CREATE TABLE IF NOT EXISTS satellite_tles (
    id SERIAL PRIMARY KEY,
    norad_id INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    tle_line1 VARCHAR(70) NOT NULL,
    tle_line2 VARCHAR(70) NOT NULL,
    epoch TIMESTAMP WITH TIME ZONE NOT NULL,
    inclination DECIMAL(8, 4),
    eccentricity DECIMAL(12, 10),
    period_minutes DECIMAL(10, 4),
    apogee_km DECIMAL(10, 2),
    perigee_km DECIMAL(10, 2),
    source_name VARCHAR(100) DEFAULT 'CelesTrak',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_satellite_tles_norad_id ON satellite_tles (norad_id);
CREATE INDEX idx_satellite_tles_epoch ON satellite_tles (epoch);
CREATE UNIQUE INDEX idx_satellite_tles_unique ON satellite_tles (norad_id, epoch);


-- =============================================================================
-- IMAGERY METADATA
-- =============================================================================

CREATE TABLE IF NOT EXISTS imagery_metadata (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    region_id VARCHAR(50) REFERENCES regions(id),
    source VARCHAR(50) NOT NULL,
    product VARCHAR(100) NOT NULL,
    bounds GEOMETRY(POLYGON, 4326) NOT NULL,
    acquisition_time TIMESTAMP WITH TIME ZONE NOT NULL,
    cloud_cover DECIMAL(5, 2),
    resolution_m DECIMAL(8, 2),
    processing_level VARCHAR(20),
    storage_path TEXT,
    storage_type VARCHAR(20) DEFAULT 'local',
    file_size_bytes BIGINT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_imagery_region ON imagery_metadata (region_id);
CREATE INDEX idx_imagery_bounds ON imagery_metadata USING GIST (bounds);
CREATE INDEX idx_imagery_source ON imagery_metadata (source);
CREATE INDEX idx_imagery_acquisition ON imagery_metadata (acquisition_time);


-- =============================================================================
-- REPORTS
-- =============================================================================

CREATE TABLE IF NOT EXISTS reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    region_id VARCHAR(50) NOT NULL REFERENCES regions(id),
    type VARCHAR(50) NOT NULL,
    title VARCHAR(500) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    parameters JSONB DEFAULT '{}',
    sections JSONB DEFAULT '[]',
    confidence_overall INTEGER,
    confidence_factors JSONB DEFAULT '[]',
    caveats JSONB DEFAULT '[]',
    sources JSONB DEFAULT '[]',
    markdown_content TEXT,
    pdf_path TEXT,
    generated_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_reports_region ON reports (region_id);
CREATE INDEX idx_reports_type ON reports (type);
CREATE INDEX idx_reports_status ON reports (status);
CREATE INDEX idx_reports_generated ON reports (generated_at);


-- =============================================================================
-- JOBS
-- =============================================================================

CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    priority INTEGER DEFAULT 5,
    payload JSONB NOT NULL,
    result JSONB,
    error_message TEXT,
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_jobs_status ON jobs (status);
CREATE INDEX idx_jobs_type ON jobs (type);
CREATE INDEX idx_jobs_created ON jobs (created_at);


-- =============================================================================
-- AUDIT LOG
-- =============================================================================

CREATE TABLE IF NOT EXISTS audit_log (
    id BIGSERIAL PRIMARY KEY,
    action VARCHAR(50) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id VARCHAR(100),
    user_id VARCHAR(100),
    ip_address INET,
    user_agent TEXT,
    details JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_audit_action ON audit_log (action);
CREATE INDEX idx_audit_entity ON audit_log (entity_type, entity_id);
CREATE INDEX idx_audit_created ON audit_log (created_at);


-- =============================================================================
-- FUNCTIONS
-- =============================================================================

-- Update timestamp function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to tables with updated_at
CREATE TRIGGER update_regions_updated_at
    BEFORE UPDATE ON regions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_infrastructure_updated_at
    BEFORE UPDATE ON infrastructure
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reports_updated_at
    BEFORE UPDATE ON reports
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobs_updated_at
    BEFORE UPDATE ON jobs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
