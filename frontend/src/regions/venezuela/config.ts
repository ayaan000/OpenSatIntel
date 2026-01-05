/**
 * Venezuela Region Configuration
 * Contains AOI boundaries, layer definitions, and default settings
 */

import type { Region, LayerConfig, BoundingBox, AreaOfInterest } from '@/types';

// Venezuela bounding box
export const VENEZUELA_BOUNDS: BoundingBox = {
    north: 12.2,
    south: 0.6,
    east: -59.8,
    west: -73.4,
};

// Venezuela center coordinates
export const VENEZUELA_CENTER = {
    latitude: 7.0,
    longitude: -66.0,
};

// Default layer configuration
export const VENEZUELA_LAYERS: LayerConfig[] = [
    {
        id: 'oil_fields',
        name: 'Oil Fields',
        type: 'infrastructure',
        visible: true,
        opacity: 1.0,
        style: {
            color: '#854d0e',
            fillColor: '#854d0e',
            radius: 8,
        },
    },
    {
        id: 'refineries',
        name: 'Refineries',
        type: 'infrastructure',
        visible: true,
        opacity: 1.0,
        style: {
            color: '#dc2626',
            fillColor: '#dc2626',
            radius: 10,
        },
    },
    {
        id: 'pipelines',
        name: 'Pipelines',
        type: 'infrastructure',
        visible: true,
        opacity: 0.8,
        style: {
            color: '#ca8a04',
            strokeWidth: 2,
        },
    },
    {
        id: 'ports',
        name: 'Ports & Terminals',
        type: 'infrastructure',
        visible: true,
        opacity: 1.0,
        style: {
            color: '#0284c7',
            fillColor: '#0284c7',
            radius: 8,
        },
    },
    {
        id: 'power_plants',
        name: 'Power Plants',
        type: 'infrastructure',
        visible: true,
        opacity: 1.0,
        style: {
            color: '#7c3aed',
            fillColor: '#7c3aed',
            radius: 8,
        },
    },
    {
        id: 'mining_zones',
        name: 'Mining Zones',
        type: 'infrastructure',
        visible: false,
        opacity: 0.7,
        style: {
            color: '#d97706',
            fillColor: '#d97706',
            radius: 6,
        },
    },
    {
        id: 'ships',
        name: 'Ship Tracking',
        type: 'tracking',
        visible: false,
        opacity: 1.0,
        style: {
            color: '#06b6d4',
        },
    },
    {
        id: 'aircraft',
        name: 'Aircraft Tracking',
        type: 'tracking',
        visible: false,
        opacity: 1.0,
        style: {
            color: '#22c55e',
        },
    },
    {
        id: 'satellites',
        name: 'Satellite Overpasses',
        type: 'tracking',
        visible: false,
        opacity: 0.8,
        style: {
            color: '#a855f7',
        },
    },
    {
        id: 'nasa_gibs',
        name: 'NASA GIBS Imagery',
        type: 'imagery',
        visible: false,
        opacity: 0.8,
    },
    {
        id: 'viirs_night',
        name: 'VIIRS Night Lights',
        type: 'imagery',
        visible: false,
        opacity: 0.7,
    },
];

// Areas of Interest for Venezuela
export const VENEZUELA_AOIS: AreaOfInterest[] = [
    {
        id: 'orinoco_belt',
        name: 'Orinoco Oil Belt',
        type: 'oil_field',
        priority: 1,
        description: 'World\'s largest oil reserve, containing extra-heavy crude oil deposits.',
        geometry: {
            type: 'Polygon',
            coordinates: [[
                [-67.5, 8.5],
                [-62.5, 8.5],
                [-62.5, 7.5],
                [-67.5, 7.5],
                [-67.5, 8.5],
            ]],
        },
    },
    {
        id: 'maracaibo_basin',
        name: 'Lake Maracaibo Basin',
        type: 'oil_field',
        priority: 1,
        description: 'Historic oil production region with extensive offshore and onshore operations.',
        geometry: {
            type: 'Polygon',
            coordinates: [[
                [-72.5, 11.0],
                [-71.0, 11.0],
                [-71.0, 9.5],
                [-72.5, 9.5],
                [-72.5, 11.0],
            ]],
        },
    },
    {
        id: 'paraguana_peninsula',
        name: 'Paraguaná Peninsula',
        type: 'refinery',
        priority: 1,
        description: 'Location of the Amuay-Cardón refinery complex, one of the largest in the world.',
        geometry: {
            type: 'Polygon',
            coordinates: [[
                [-70.5, 12.2],
                [-69.5, 12.2],
                [-69.5, 11.5],
                [-70.5, 11.5],
                [-70.5, 12.2],
            ]],
        },
    },
    {
        id: 'jose_complex',
        name: 'Jose Industrial Complex',
        type: 'port',
        priority: 1,
        description: 'Major oil export terminal and industrial port on the northern coast.',
        geometry: {
            type: 'Polygon',
            coordinates: [[
                [-65.2, 10.3],
                [-64.8, 10.3],
                [-64.8, 10.0],
                [-65.2, 10.0],
                [-65.2, 10.3],
            ]],
        },
    },
    {
        id: 'arco_minero',
        name: 'Arco Minero del Orinoco',
        type: 'mining_zone',
        priority: 2,
        description: 'Mining arc zone designated for gold, diamonds, and other minerals extraction.',
        geometry: {
            type: 'Polygon',
            coordinates: [[
                [-67.0, 7.5],
                [-62.0, 7.5],
                [-62.0, 5.5],
                [-67.0, 5.5],
                [-67.0, 7.5],
            ]],
        },
    },
    {
        id: 'guri_dam',
        name: 'Guri Dam Complex',
        type: 'power_plant',
        priority: 1,
        description: 'One of the world\'s largest hydroelectric dams, providing majority of Venezuela\'s electricity.',
        geometry: {
            type: 'Polygon',
            coordinates: [[
                [-63.2, 7.8],
                [-62.8, 7.8],
                [-62.8, 7.4],
                [-63.2, 7.4],
                [-63.2, 7.8],
            ]],
        },
    },
];

// Region statistics
export const VENEZUELA_STATS = {
    oilFields: 47,
    refineries: 6,
    ports: 12,
    powerPlants: 23,
    pipelines: 8200, // km
    miningZones: 15,
};

// Complete region configuration
export const VENEZUELA_CONFIG: Region & {
    aois: AreaOfInterest[];
    stats: typeof VENEZUELA_STATS;
} = {
    id: 'venezuela',
    name: 'Venezuela',
    code: 'VE',
    bounds: VENEZUELA_BOUNDS,
    center: VENEZUELA_CENTER,
    timezone: 'America/Caracas',
    config: {
        defaultZoom: 6,
        layers: VENEZUELA_LAYERS,
        dataSources: [
            { id: 'nasa_gibs', name: 'NASA GIBS', type: 'nasa_gibs' },
            { id: 'opensky', name: 'OpenSky Network', type: 'opensky' },
            { id: 'celestrak', name: 'CelesTrak', type: 'celestrak' },
            { id: 'eia', name: 'EIA Energy Data', type: 'eia' },
            { id: 'osm', name: 'OpenStreetMap', type: 'osm' },
        ],
        reportTypes: [
            'infrastructure_status',
            'energy_production',
            'maritime_activity',
            'change_detection',
        ],
    },
    layers: VENEZUELA_LAYERS,
    aois: VENEZUELA_AOIS,
    stats: VENEZUELA_STATS,
};

export default VENEZUELA_CONFIG;
