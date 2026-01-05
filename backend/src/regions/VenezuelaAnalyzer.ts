/**
 * Venezuela Region Analyzer
 * Comprehensive analyzer for Venezuelan infrastructure, energy, and logistics
 */

import { BaseRegionAnalyzer, RegionInfo } from './BaseRegionAnalyzer';
import type {
    BoundingBox,
    Coordinates,
    AreaOfInterest,
    InfrastructureEntity,
    LayerConfig,
    OilField,
    Refinery,
    Port,
    PowerPlant,
    MiningSite,
} from '../types';
import venezuelaConfig from '../../data/regions/venezuela.json';

export class VenezuelaAnalyzer extends BaseRegionAnalyzer {
    readonly regionId = 'venezuela';
    readonly name = 'Venezuela';

    // Infrastructure data (loaded from seed data)
    private _oilFields: OilField[] = [];
    private _refineries: Refinery[] = [];
    private _ports: Port[] = [];
    private _powerPlants: PowerPlant[] = [];
    private _miningZones: MiningSite[] = [];

    constructor() {
        super();
        this.loadSeedData();
    }

    /**
     * Load infrastructure seed data
     */
    private loadSeedData(): void {
        try {
            // Load from JSON config
            const config = venezuelaConfig;

            this._oilFields = config.infrastructure?.oilFields || [];
            this._refineries = config.infrastructure?.refineries || [];
            this._ports = config.infrastructure?.ports || [];
            this._powerPlants = config.infrastructure?.powerPlants || [];
            this._miningZones = config.infrastructure?.miningZones || [];
        } catch (error) {
            console.error('Failed to load Venezuela seed data:', error);
        }
    }

    getRegionInfo(): RegionInfo {
        return {
            id: this.regionId,
            name: this.name,
            code: 'VE',
            bounds: this.getBounds(),
            center: this.getCenter(),
            timezone: 'America/Caracas',
            layers: this.getLayers(),
            stats: this.getStats(),
        };
    }

    getBounds(): BoundingBox {
        return {
            north: 12.2,
            south: 0.6,
            east: -59.8,
            west: -73.4,
        };
    }

    getCenter(): Coordinates {
        return {
            latitude: 7.0,
            longitude: -66.0,
        };
    }

    /**
     * Get infrastructure entities, optionally filtered by type
     */
    getInfrastructure(type?: string): InfrastructureEntity[] {
        const all: InfrastructureEntity[] = [
            ...this._oilFields,
            ...this._refineries,
            ...this._ports,
            ...this._powerPlants,
            ...this._miningZones,
        ];

        if (type) {
            return all.filter(e => e.type === type);
        }

        return all;
    }

    /**
     * Get oil fields specifically
     */
    getOilFields(): OilField[] {
        return this._oilFields;
    }

    /**
     * Get refineries specifically
     */
    getRefineries(): Refinery[] {
        return this._refineries;
    }

    /**
     * Get ports specifically
     */
    getPorts(): Port[] {
        return this._ports;
    }

    /**
     * Get power plants specifically
     */
    getPowerPlants(): PowerPlant[] {
        return this._powerPlants;
    }

    /**
     * Get mining zones specifically
     */
    getMiningZones(): MiningSite[] {
        return this._miningZones;
    }

    /**
     * Get areas of interest for Venezuela
     */
    getAreasOfInterest(): AreaOfInterest[] {
        return [
            {
                id: 'orinoco_belt',
                name: 'Orinoco Oil Belt',
                type: 'oil_field',
                priority: 1,
                description: 'World\'s largest oil reserve with extra-heavy crude deposits',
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
                description: 'Historic oil production region with offshore and onshore operations',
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
                description: 'Location of Amuay-Cardón refinery complex',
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
                description: 'Major oil export terminal on northern coast',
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
                description: 'Mining arc for gold, diamonds, and minerals',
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
                description: 'One of world\'s largest hydroelectric facilities',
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
    }

    /**
     * Get available data layers
     */
    getLayers(): LayerConfig[] {
        return [
            {
                id: 'oil_fields',
                name: 'Oil Fields',
                type: 'infrastructure',
                visible: true,
                opacity: 1.0,
                style: { color: '#854d0e', fillColor: '#854d0e', radius: 8 },
            },
            {
                id: 'refineries',
                name: 'Refineries',
                type: 'infrastructure',
                visible: true,
                opacity: 1.0,
                style: { color: '#dc2626', fillColor: '#dc2626', radius: 10 },
            },
            {
                id: 'pipelines',
                name: 'Pipelines',
                type: 'infrastructure',
                visible: true,
                opacity: 0.8,
                style: { color: '#ca8a04', strokeWidth: 2 },
            },
            {
                id: 'ports',
                name: 'Ports & Terminals',
                type: 'infrastructure',
                visible: true,
                opacity: 1.0,
                style: { color: '#0284c7', fillColor: '#0284c7', radius: 8 },
            },
            {
                id: 'power_plants',
                name: 'Power Plants',
                type: 'infrastructure',
                visible: true,
                opacity: 1.0,
                style: { color: '#7c3aed', fillColor: '#7c3aed', radius: 8 },
            },
            {
                id: 'mining_zones',
                name: 'Mining Zones',
                type: 'infrastructure',
                visible: false,
                opacity: 0.7,
                style: { color: '#d97706', fillColor: '#d97706', radius: 6 },
            },
            {
                id: 'ships',
                name: 'Ship Tracking',
                type: 'tracking',
                visible: false,
                opacity: 1.0,
                style: { color: '#06b6d4' },
            },
            {
                id: 'aircraft',
                name: 'Aircraft Tracking',
                type: 'tracking',
                visible: false,
                opacity: 1.0,
                style: { color: '#22c55e' },
            },
            {
                id: 'satellites',
                name: 'Satellite Overpasses',
                type: 'tracking',
                visible: false,
                opacity: 0.8,
                style: { color: '#a855f7' },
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
    }

    /**
     * Get region statistics
     */
    getStats(): Record<string, number> {
        return {
            oilFields: this._oilFields.length || 47,
            refineries: this._refineries.length || 6,
            ports: this._ports.length || 12,
            powerPlants: this._powerPlants.length || 23,
            miningZones: this._miningZones.length || 15,
            pipelinesKm: 8200,
        };
    }
}
