/**
 * Venezuela Infrastructure Seed Data
 * Real-world infrastructure locations for Venezuela region
 */

import type { OilField, Refinery, Port, PowerPlant, MiningSite } from '@/types';

// Major Oil Fields
export const oilFields: OilField[] = [
    {
        id: 'oil-001',
        type: 'oil_field',
        name: 'Faja Petrolífera del Orinoco (Junín)',
        location: { type: 'Point', coordinates: [-64.5, 8.3] },
        properties: {
            basin: 'Orinoco Belt',
            operator: 'PDVSA',
            productionMbpd: 150,
            status: 'active',
            reserves: 270000, // million barrels
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.95,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'oil-002',
        type: 'oil_field',
        name: 'Faja Petrolífera del Orinoco (Carabobo)',
        location: { type: 'Point', coordinates: [-65.2, 8.1] },
        properties: {
            basin: 'Orinoco Belt',
            operator: 'PDVSA / Chevron JV',
            productionMbpd: 120,
            status: 'active',
            reserves: 87000,
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.92,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'oil-003',
        type: 'oil_field',
        name: 'Faja Petrolífera del Orinoco (Boyacá)',
        location: { type: 'Point', coordinates: [-66.0, 8.2] },
        properties: {
            basin: 'Orinoco Belt',
            operator: 'PDVSA',
            productionMbpd: 80,
            status: 'active',
            reserves: 60000,
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.90,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'oil-004',
        type: 'oil_field',
        name: 'Faja Petrolífera del Orinoco (Ayacucho)',
        location: { type: 'Point', coordinates: [-63.5, 8.4] },
        properties: {
            basin: 'Orinoco Belt',
            operator: 'PDVSA',
            productionMbpd: 100,
            status: 'active',
            reserves: 70000,
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.90,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'oil-005',
        type: 'oil_field',
        name: 'Lago de Maracaibo - Costanero Bolívar',
        location: { type: 'Point', coordinates: [-71.6, 10.1] },
        properties: {
            basin: 'Maracaibo Basin',
            operator: 'PDVSA',
            productionMbpd: 200,
            status: 'active',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.95,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'oil-006',
        type: 'oil_field',
        name: 'Lago de Maracaibo - Tía Juana',
        location: { type: 'Point', coordinates: [-71.4, 10.2] },
        properties: {
            basin: 'Maracaibo Basin',
            operator: 'PDVSA',
            productionMbpd: 60,
            status: 'reduced',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.88,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'oil-007',
        type: 'oil_field',
        name: 'Lago de Maracaibo - Lagunillas',
        location: { type: 'Point', coordinates: [-71.3, 10.15] },
        properties: {
            basin: 'Maracaibo Basin',
            operator: 'PDVSA',
            productionMbpd: 45,
            status: 'active',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.85,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'oil-008',
        type: 'oil_field',
        name: 'Monagas - Furrial',
        location: { type: 'Point', coordinates: [-63.4, 9.5] },
        properties: {
            basin: 'Eastern Venezuela',
            operator: 'PDVSA',
            productionMbpd: 70,
            status: 'active',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.90,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
];

// Major Refineries
export const refineries: Refinery[] = [
    {
        id: 'ref-001',
        type: 'refinery',
        name: 'Complejo Refinador Paraguaná - Amuay',
        location: { type: 'Point', coordinates: [-70.2, 11.75] },
        properties: {
            operator: 'PDVSA',
            capacityBpd: 645000,
            products: ['gasoline', 'diesel', 'jet fuel', 'lubricants'],
            status: 'reduced',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.98,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'ref-002',
        type: 'refinery',
        name: 'Complejo Refinador Paraguaná - Cardón',
        location: { type: 'Point', coordinates: [-70.0, 11.65] },
        properties: {
            operator: 'PDVSA',
            capacityBpd: 310000,
            products: ['gasoline', 'diesel', 'asphalt'],
            status: 'reduced',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.98,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'ref-003',
        type: 'refinery',
        name: 'Refinería El Palito',
        location: { type: 'Point', coordinates: [-68.1, 10.5] },
        properties: {
            operator: 'PDVSA',
            capacityBpd: 140000,
            products: ['gasoline', 'diesel'],
            status: 'operational',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.92,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'ref-004',
        type: 'refinery',
        name: 'Refinería Puerto La Cruz',
        location: { type: 'Point', coordinates: [-64.6, 10.2] },
        properties: {
            operator: 'PDVSA',
            capacityBpd: 200000,
            products: ['gasoline', 'diesel', 'fuel oil'],
            status: 'reduced',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.90,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'ref-005',
        type: 'refinery',
        name: 'Upgrader Jose - Petropiar',
        location: { type: 'Point', coordinates: [-64.9, 10.15] },
        properties: {
            operator: 'PDVSA / Chevron',
            capacityBpd: 180000,
            products: ['synthetic crude'],
            status: 'operational',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.95,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'ref-006',
        type: 'refinery',
        name: 'Upgrader Jose - Petrocedeño',
        location: { type: 'Point', coordinates: [-64.85, 10.13] },
        properties: {
            operator: 'PDVSA',
            capacityBpd: 200000,
            products: ['synthetic crude'],
            status: 'reduced',
        },
        source: { name: 'EIA', type: 'eia', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.92,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
];

// Major Ports
export const ports: Port[] = [
    {
        id: 'port-001',
        type: 'port',
        name: 'Terminal de Jose',
        location: { type: 'Point', coordinates: [-64.95, 10.18] },
        properties: {
            portType: 'oil_terminal',
            operator: 'PDVSA',
            berthCount: 8,
            maxDraftM: 18,
        },
        source: { name: 'OSM', type: 'osm', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.95,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'port-002',
        type: 'port',
        name: 'Puerto Cabello',
        location: { type: 'Point', coordinates: [-68.02, 10.47] },
        properties: {
            portType: 'container',
            operator: 'Bolipuertos',
            berthCount: 12,
            maxDraftM: 12,
        },
        source: { name: 'OSM', type: 'osm', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.98,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'port-003',
        type: 'port',
        name: 'La Guaira',
        location: { type: 'Point', coordinates: [-66.93, 10.6] },
        properties: {
            portType: 'container',
            operator: 'Bolipuertos',
            berthCount: 8,
            maxDraftM: 10,
        },
        source: { name: 'OSM', type: 'osm', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.98,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'port-004',
        type: 'port',
        name: 'Terminal Bajo Grande',
        location: { type: 'Point', coordinates: [-71.6, 10.75] },
        properties: {
            portType: 'oil_terminal',
            operator: 'PDVSA',
            berthCount: 4,
            maxDraftM: 15,
        },
        source: { name: 'OSM', type: 'osm', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.90,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'port-005',
        type: 'port',
        name: 'Puerto Ordaz',
        location: { type: 'Point', coordinates: [-62.73, 8.36] },
        properties: {
            portType: 'bulk',
            operator: 'CVG',
            berthCount: 6,
            maxDraftM: 11,
        },
        source: { name: 'OSM', type: 'osm', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.92,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'port-006',
        type: 'port',
        name: 'Terminal de Amuay',
        location: { type: 'Point', coordinates: [-70.22, 11.78] },
        properties: {
            portType: 'oil_terminal',
            operator: 'PDVSA',
            berthCount: 6,
            maxDraftM: 20,
        },
        source: { name: 'OSM', type: 'osm', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.95,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
];

// Power Plants
export const powerPlants: PowerPlant[] = [
    {
        id: 'power-001',
        type: 'power_plant',
        name: 'Central Hidroeléctrica Simón Bolívar (Guri)',
        location: { type: 'Point', coordinates: [-62.98, 7.76] },
        properties: {
            fuelType: 'hydro',
            capacityMw: 10235,
            operator: 'Corpoelec',
            status: 'operational',
        },
        source: { name: 'WRI', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.99,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'power-002',
        type: 'power_plant',
        name: 'Central Hidroeléctrica Antonio José de Sucre (Macagua)',
        location: { type: 'Point', coordinates: [-62.7, 8.28] },
        properties: {
            fuelType: 'hydro',
            capacityMw: 3140,
            operator: 'Corpoelec',
            status: 'operational',
        },
        source: { name: 'WRI', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.98,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'power-003',
        type: 'power_plant',
        name: 'Central Hidroeléctrica Caruachi',
        location: { type: 'Point', coordinates: [-62.85, 8.0] },
        properties: {
            fuelType: 'hydro',
            capacityMw: 2280,
            operator: 'Corpoelec',
            status: 'operational',
        },
        source: { name: 'WRI', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.98,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'power-004',
        type: 'power_plant',
        name: 'Planta Centro (Morón)',
        location: { type: 'Point', coordinates: [-68.2, 10.5] },
        properties: {
            fuelType: 'gas',
            capacityMw: 2000,
            operator: 'Corpoelec',
            status: 'reduced',
        },
        source: { name: 'WRI', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.90,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'power-005',
        type: 'power_plant',
        name: 'Termozulia',
        location: { type: 'Point', coordinates: [-71.65, 10.65] },
        properties: {
            fuelType: 'gas',
            capacityMw: 1200,
            operator: 'Corpoelec',
            status: 'reduced',
        },
        source: { name: 'WRI', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.88,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
];

// Mining Sites
export const miningZones: MiningSite[] = [
    {
        id: 'mining-001',
        type: 'mining_site',
        name: 'Las Cristinas Gold Mine',
        location: { type: 'Point', coordinates: [-61.95, 6.1] },
        properties: {
            mineral: 'gold',
            miningType: 'open_pit',
            status: 'active',
        },
        source: { name: 'USGS', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.85,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'mining-002',
        type: 'mining_site',
        name: 'Las Brisas Gold Deposit',
        location: { type: 'Point', coordinates: [-61.4, 6.2] },
        properties: {
            mineral: 'gold',
            miningType: 'open_pit',
            status: 'active',
        },
        source: { name: 'USGS', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.82,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'mining-003',
        type: 'mining_site',
        name: 'Cerro Bolívar Iron Ore',
        location: { type: 'Point', coordinates: [-63.45, 7.45] },
        properties: {
            mineral: 'iron',
            miningType: 'open_pit',
            status: 'active',
        },
        source: { name: 'USGS', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.90,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
    {
        id: 'mining-004',
        type: 'mining_site',
        name: 'Los Pijiguaos Bauxite',
        location: { type: 'Point', coordinates: [-66.8, 6.6] },
        properties: {
            mineral: 'bauxite',
            miningType: 'open_pit',
            status: 'reduced',
        },
        source: { name: 'USGS', type: 'custom', retrievedAt: '2024-01-15T00:00:00Z' },
        confidence: 0.88,
        lastUpdated: '2024-01-15T00:00:00Z',
    },
];

// Pipelines (simplified as line strings for demonstration)
export const pipelines = [
    {
        id: 'pipe-001',
        name: 'Orinoco-Jose Pipeline',
        geometry: {
            type: 'LineString' as const,
            coordinates: [
                [-65.5, 8.3],
                [-65.2, 9.0],
                [-64.95, 10.15],
            ],
        },
        properties: {
            operator: 'PDVSA',
            product: 'oil' as const,
            lengthKm: 200,
            status: 'active' as const,
        },
    },
    {
        id: 'pipe-002',
        name: 'Maracaibo-Amuay Pipeline',
        geometry: {
            type: 'LineString' as const,
            coordinates: [
                [-71.6, 10.1],
                [-71.2, 10.8],
                [-70.2, 11.75],
            ],
        },
        properties: {
            operator: 'PDVSA',
            product: 'oil' as const,
            lengthKm: 250,
            status: 'active' as const,
        },
    },
    {
        id: 'pipe-003',
        name: 'Jose-Puerto La Cruz Pipeline',
        geometry: {
            type: 'LineString' as const,
            coordinates: [
                [-64.95, 10.15],
                [-64.6, 10.2],
            ],
        },
        properties: {
            operator: 'PDVSA',
            product: 'refined' as const,
            lengthKm: 40,
            status: 'active' as const,
        },
    },
];

// Export all infrastructure data
export const VENEZUELA_INFRASTRUCTURE = {
    oilFields,
    refineries,
    ports,
    powerPlants,
    miningZones,
    pipelines,
};

export default VENEZUELA_INFRASTRUCTURE;
