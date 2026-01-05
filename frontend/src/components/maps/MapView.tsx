'use client';

import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { Region, LayerConfig, InfrastructureEntity } from '@/types';
import type { ShipData } from '@/hooks/useLiveShips';
import type { SatelliteData } from '@/hooks/useLiveSatellites';
import { VENEZUELA_INFRASTRUCTURE } from '@/data/venezuela-infrastructure';

// Helper function to get flag emoji from country code
function getFlagEmoji(countryCode: string): string {
    const flags: Record<string, string> = {
        US: '🇺🇸', CN: '🇨🇳', RU: '🇷🇺', IR: '🇮🇷', CU: '🇨🇺', VE: '🇻🇪',
        PA: '🇵🇦', LR: '🇱🇷', HK: '🇭🇰', IN: '🇮🇳', MH: '🇲🇭', GR: '🇬🇷',
    };
    return flags[countryCode] || '🏳️';
}

interface MapViewProps {
    region: Region;
    layers: LayerConfig[];
    mode: '2d' | '3d';
    onEntitySelect?: (entity: InfrastructureEntity | null) => void;
    ships?: ShipData[];
    satellites?: SatelliteData[];
}

export default function MapView({ region, layers, mode, onEntitySelect, ships = [], satellites = [] }: MapViewProps) {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const shipMarkers = useRef<maplibregl.Marker[]>([]);
    const satelliteMarkers = useRef<maplibregl.Marker[]>([]);
    const [mapLoaded, setMapLoaded] = useState(false);

    // Initialize map
    useEffect(() => {
        if (!mapContainer.current || map.current) return;

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: {
                version: 8,
                sources: {
                    'osm-tiles': {
                        type: 'raster',
                        tiles: [
                            'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
                            'https://b.tile.openstreetmap.org/{z}/{x}/{y}.png',
                            'https://c.tile.openstreetmap.org/{z}/{x}/{y}.png',
                        ],
                        tileSize: 256,
                        attribution: '© OpenStreetMap contributors',
                    },
                    'satellite': {
                        type: 'raster',
                        tiles: [
                            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
                        ],
                        tileSize: 256,
                        attribution: '© Esri',
                    },
                },
                layers: [
                    {
                        id: 'satellite-layer',
                        type: 'raster',
                        source: 'satellite',
                        paint: {
                            'raster-opacity': 0.9,
                        },
                    },
                ],
            },
            center: [region.center.longitude, region.center.latitude],
            zoom: region.config.defaultZoom,
            pitch: mode === '3d' ? 45 : 0,
            bearing: 0,
        });

        map.current.addControl(new maplibregl.NavigationControl(), 'top-right');
        map.current.addControl(new maplibregl.ScaleControl(), 'bottom-left');

        map.current.on('load', () => {
            setMapLoaded(true);
            addInfrastructureLayers();
        });

        return () => {
            // Clear markers
            shipMarkers.current.forEach(m => m.remove());
            satelliteMarkers.current.forEach(m => m.remove());
            map.current?.remove();
            map.current = null;
        };
    }, []);

    // Add infrastructure layers
    const addInfrastructureLayers = () => {
        if (!map.current) return;

        // Add infrastructure sources and layers
        const infrastructureTypes = [
            { id: 'oil_fields', data: VENEZUELA_INFRASTRUCTURE.oilFields, color: '#854d0e' },
            { id: 'refineries', data: VENEZUELA_INFRASTRUCTURE.refineries, color: '#dc2626' },
            { id: 'ports', data: VENEZUELA_INFRASTRUCTURE.ports, color: '#0284c7' },
            { id: 'power_plants', data: VENEZUELA_INFRASTRUCTURE.powerPlants, color: '#7c3aed' },
            { id: 'mining_zones', data: VENEZUELA_INFRASTRUCTURE.miningZones, color: '#d97706' },
        ];

        infrastructureTypes.forEach(({ id, data, color }) => {
            // Add source
            map.current!.addSource(id, {
                type: 'geojson',
                data: {
                    type: 'FeatureCollection',
                    features: data.map(item => ({
                        type: 'Feature' as const,
                        geometry: item.location,
                        properties: {
                            id: item.id,
                            name: item.name,
                            type: item.type,
                            ...item.properties,
                        },
                    })),
                },
            });

            // Add circle layer
            map.current!.addLayer({
                id: `${id}-layer`,
                type: 'circle',
                source: id,
                paint: {
                    'circle-radius': 8,
                    'circle-color': color,
                    'circle-stroke-width': 2,
                    'circle-stroke-color': '#ffffff',
                    'circle-opacity': 0.9,
                },
            });

            // Add labels
            map.current!.addLayer({
                id: `${id}-labels`,
                type: 'symbol',
                source: id,
                layout: {
                    'text-field': ['get', 'name'],
                    'text-size': 10,
                    'text-offset': [0, 1.5],
                    'text-anchor': 'top',
                },
                paint: {
                    'text-color': '#ffffff',
                    'text-halo-color': '#000000',
                    'text-halo-width': 1,
                },
            });

            // Add click handler
            map.current!.on('click', `${id}-layer`, (e) => {
                if (e.features && e.features[0]) {
                    const feature = e.features[0];
                    const entity: InfrastructureEntity = {
                        id: feature.properties.id,
                        type: feature.properties.type,
                        name: feature.properties.name,
                        location: feature.geometry as any,
                        properties: feature.properties,
                        source: { name: 'Local Data', type: 'seed', retrievedAt: new Date().toISOString() },
                        confidence: 0.9,
                        lastUpdated: new Date().toISOString(),
                    };
                    onEntitySelect?.(entity);
                }
            });

            // Change cursor on hover
            map.current!.on('mouseenter', `${id}-layer`, () => {
                map.current!.getCanvas().style.cursor = 'pointer';
            });
            map.current!.on('mouseleave', `${id}-layer`, () => {
                map.current!.getCanvas().style.cursor = '';
            });
        });

        // Add pipelines
        map.current!.addSource('pipelines', {
            type: 'geojson',
            data: {
                type: 'FeatureCollection',
                features: VENEZUELA_INFRASTRUCTURE.pipelines.map(pipe => ({
                    type: 'Feature' as const,
                    geometry: pipe.geometry,
                    properties: {
                        id: pipe.id,
                        name: pipe.name,
                        ...pipe.properties,
                    },
                })),
            },
        });

        map.current!.addLayer({
            id: 'pipelines-layer',
            type: 'line',
            source: 'pipelines',
            paint: {
                'line-color': '#ca8a04',
                'line-width': 3,
                'line-opacity': 0.8,
            },
        });
    };

    // Update ship markers
    useEffect(() => {
        if (!map.current || !mapLoaded) return;

        // Clear existing ship markers
        shipMarkers.current.forEach(m => m.remove());
        shipMarkers.current = [];

        // Add new ship markers
        ships.forEach(ship => {
            // Create custom marker element
            const el = document.createElement('div');
            el.className = 'ship-marker';

            // Color based on sanctions risk first, then category
            let bgColor = '#06b6d4'; // cyan for commercial
            let borderColor = 'white';
            let showWarning = false;

            if (ship.sanctionsRisk === 'high') {
                bgColor = '#dc2626'; // red
                borderColor = '#fca5a5';
                showWarning = true;
            } else if (ship.sanctionsRisk === 'medium') {
                bgColor = '#f59e0b'; // yellow
                borderColor = '#fcd34d';
                showWarning = true;
            } else if (ship.category === 'military') {
                bgColor = '#8b5cf6'; // purple for military
            } else if (ship.category === 'government') {
                bgColor = '#10b981'; // green for government
            } else if (ship.category === 'fishing') {
                bgColor = '#3b82f6'; // blue
            }

            el.innerHTML = `
                <div style="
                    width: ${showWarning ? '18px' : '14px'};
                    height: ${showWarning ? '18px' : '14px'};
                    background: ${bgColor};
                    border: 2px solid ${borderColor};
                    border-radius: 50%;
                    box-shadow: 0 0 ${showWarning ? '12px' : '8px'} ${bgColor}${showWarning ? '' : '80'};
                    cursor: pointer;
                    position: relative;
                    ${showWarning ? 'animation: pulse 1.5s infinite;' : ''}
                ">
                    ${showWarning ? `<div style="
                        position: absolute;
                        top: -8px;
                        right: -8px;
                        font-size: 10px;
                    ">⚠️</div>` : ''}
                    <div style="
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        width: 20px;
                        height: 2px;
                        background: ${bgColor};
                        transform-origin: left center;
                        transform: rotate(${ship.heading - 90}deg);
                        opacity: ${ship.status === 'underway' ? 0.8 : 0};
                    "></div>
                </div>
            `;

            // Build popup with geopolitical context
            const sanctionsHtml = ship.sanctionsRisk && ship.sanctionsRisk !== 'none' ? `
                <div style="
                    margin-top: 8px;
                    padding: 6px;
                    border-radius: 4px;
                    background: ${ship.sanctionsRisk === 'high' ? '#7f1d1d' : '#78350f'};
                ">
                    <div style="font-size: 10px; font-weight: 600; color: ${ship.sanctionsRisk === 'high' ? '#fca5a5' : '#fcd34d'}; margin-bottom: 4px;">
                        ⚠️ ${ship.sanctionsRisk.toUpperCase()} RISK
                    </div>
                    ${ship.affiliatedEntity ? `<div style="font-size: 10px; color: #9ca3af;">Entity: ${ship.affiliatedEntity}</div>` : ''}
                    ${ship.geopoliticalNotes ? `<div style="font-size: 10px; color: #9ca3af; margin-top: 2px;">${ship.geopoliticalNotes}</div>` : ''}
                </div>
            ` : ship.geopoliticalNotes ? `
                <div style="margin-top: 8px; font-size: 10px; color: #6b7280; font-style: italic;">
                    ${ship.geopoliticalNotes}
                </div>
            ` : '';

            const popup = new maplibregl.Popup({
                offset: 15,
                closeButton: false,
                className: 'ship-popup'
            }).setHTML(`
                <div style="
                    background: #111118;
                    color: white;
                    padding: 12px;
                    border-radius: 8px;
                    min-width: 220px;
                    max-width: 280px;
                    font-family: system-ui;
                    border: 1px solid ${ship.sanctionsRisk === 'high' ? '#7f1d1d' : ship.sanctionsRisk === 'medium' ? '#78350f' : '#2a2a3a'};
                ">
                    <div style="font-weight: 600; margin-bottom: 4px; font-size: 14px;">${ship.name}</div>
                    <div style="font-size: 11px; color: #9ca3af; margin-bottom: 8px;">
                        ${getFlagEmoji(ship.flagCode)} ${ship.flag} • ${ship.type.toUpperCase()}
                        ${ship.imo ? ` • IMO: ${ship.imo}` : ''}
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px; font-size: 11px;">
                        <span style="color: #6b7280;">Speed:</span>
                        <span>${ship.speed.toFixed(1)} kn</span>
                        <span style="color: #6b7280;">Heading:</span>
                        <span>${ship.heading.toFixed(0)}°</span>
                        <span style="color: #6b7280;">Status:</span>
                        <span style="color: ${ship.status === 'underway' ? '#22c55e' : '#f59e0b'};">${ship.status}</span>
                        ${ship.destination ? `<span style="color: #6b7280;">Dest:</span><span>${ship.destination}</span>` : ''}
                        ${ship.cargoType ? `<span style="color: #6b7280;">Cargo:</span><span>${ship.cargoType}</span>` : ''}
                    </div>
                    <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #2a2a3a; display: flex; gap: 4px;">
                        <span style="
                            display: inline-block;
                            padding: 2px 6px;
                            border-radius: 4px;
                            font-size: 10px;
                            font-weight: 500;
                            background: ${ship.category === 'military' ? '#4c1d95' : ship.category === 'government' ? '#065f46' : '#164e63'};
                            color: ${ship.category === 'military' ? '#c4b5fd' : ship.category === 'government' ? '#6ee7b7' : '#67e8f9'};
                        ">${ship.category.toUpperCase()}</span>
                    </div>
                    ${sanctionsHtml}
                </div>
            `);

            const marker = new maplibregl.Marker({ element: el })
                .setLngLat([ship.longitude, ship.latitude])
                .setPopup(popup)
                .addTo(map.current!);

            shipMarkers.current.push(marker);
        });
    }, [ships, mapLoaded]);

    // Update satellite markers
    useEffect(() => {
        if (!map.current || !mapLoaded) return;

        // Clear existing satellite markers
        satelliteMarkers.current.forEach(m => m.remove());
        satelliteMarkers.current = [];

        // Only show satellites above Venezuela region (simplified filter)
        const visibleSatellites = satellites.filter(sat =>
            sat.latitude > -10 && sat.latitude < 25 &&
            sat.longitude > -80 && sat.longitude < -50
        ).slice(0, 50); // Limit to 50 for performance

        visibleSatellites.forEach(sat => {
            const el = document.createElement('div');
            el.className = 'satellite-marker';

            // Color based on type
            let bgColor = '#a855f7'; // purple default
            if (sat.type === 'earth_observation') bgColor = '#22c55e';
            else if (sat.type === 'military') bgColor = '#ef4444';
            else if (sat.type === 'communication') bgColor = '#3b82f6';
            else if (sat.type === 'weather') bgColor = '#06b6d4';
            else if (sat.type === 'space_station') bgColor = '#f59e0b';

            el.innerHTML = `
                <div style="
                    width: 10px;
                    height: 10px;
                    background: ${bgColor};
                    border: 1px solid white;
                    border-radius: 2px;
                    transform: rotate(45deg);
                    box-shadow: 0 0 10px ${bgColor};
                    cursor: pointer;
                    animation: pulse 2s infinite;
                "></div>
            `;

            const popup = new maplibregl.Popup({
                offset: 10,
                closeButton: false,
            }).setHTML(`
                <div style="
                    background: #111118;
                    color: white;
                    padding: 10px;
                    border-radius: 8px;
                    min-width: 160px;
                    font-family: system-ui;
                ">
                    <div style="font-weight: 600; margin-bottom: 4px; font-size: 12px;">🛰️ ${sat.name}</div>
                    <div style="font-size: 10px; color: #9ca3af; margin-bottom: 6px;">
                        NORAD: ${sat.noradId}
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px; font-size: 10px;">
                        <span style="color: #6b7280;">Alt:</span>
                        <span>${sat.altitude.toFixed(0)} km</span>
                        <span style="color: #6b7280;">Type:</span>
                        <span style="text-transform: capitalize;">${sat.type.replace('_', ' ')}</span>
                        <span style="color: #6b7280;">Country:</span>
                        <span>${sat.country || 'Unknown'}</span>
                    </div>
                </div>
            `);

            const marker = new maplibregl.Marker({ element: el })
                .setLngLat([sat.longitude, sat.latitude])
                .setPopup(popup)
                .addTo(map.current!);

            satelliteMarkers.current.push(marker);
        });
    }, [satellites, mapLoaded]);

    // Update layer visibility
    useEffect(() => {
        if (!map.current || !mapLoaded) return;

        layers.forEach(layer => {
            const layerId = `${layer.id}-layer`;
            const labelId = `${layer.id}-labels`;

            try {
                if (map.current!.getLayer(layerId)) {
                    map.current!.setLayoutProperty(
                        layerId,
                        'visibility',
                        layer.visible ? 'visible' : 'none'
                    );
                }
                if (map.current!.getLayer(labelId)) {
                    map.current!.setLayoutProperty(
                        labelId,
                        'visibility',
                        layer.visible ? 'visible' : 'none'
                    );
                }
            } catch (e) {
                // Layer might not exist yet
            }
        });
    }, [layers, mapLoaded]);

    // Update pitch for 2D/3D mode
    useEffect(() => {
        if (!map.current) return;
        map.current.easeTo({
            pitch: mode === '3d' ? 45 : 0,
            duration: 500,
        });
    }, [mode]);

    return (
        <div className="w-full h-full relative">
            <style jsx global>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.6; }
                }
                .maplibregl-popup-content {
                    background: transparent !important;
                    padding: 0 !important;
                    box-shadow: none !important;
                }
                .maplibregl-popup-tip {
                    display: none !important;
                }
            `}</style>
            <div ref={mapContainer} className="w-full h-full" />

            {/* Loading overlay */}
            {!mapLoaded && (
                <div className="absolute inset-0 bg-[#0a0a0f]/80 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-gray-400">Loading map...</p>
                    </div>
                </div>
            )}
        </div>
    );
}
