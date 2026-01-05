/**
 * Tracking Panel Component
 * Displays live satellite and ship tracking data
 */

'use client';

import React, { useState } from 'react';
import type { SatelliteData } from '@/hooks/useLiveSatellites';
import type { ShipData } from '@/hooks/useLiveShips';

interface TrackingPanelProps {
    satellites: SatelliteData[];
    ships: ShipData[];
    satellitesLoading: boolean;
    shipsLoading: boolean;
    lastSatelliteUpdate: Date | null;
    lastShipUpdate: Date | null;
    onSatelliteSelect?: (satellite: SatelliteData) => void;
    onShipSelect?: (ship: ShipData) => void;
}

type TabType = 'satellites' | 'ships';
type SatelliteFilter = 'all' | 'earth_observation' | 'military' | 'communication' | 'weather' | 'navigation' | 'space_station';
type ShipFilter = 'all' | 'commercial' | 'military' | 'tanker' | 'container';

export function TrackingPanel({
    satellites,
    ships,
    satellitesLoading,
    shipsLoading,
    lastSatelliteUpdate,
    lastShipUpdate,
    onSatelliteSelect,
    onShipSelect
}: TrackingPanelProps) {
    const [activeTab, setActiveTab] = useState<TabType>('ships');
    const [satelliteFilter, setSatelliteFilter] = useState<SatelliteFilter>('all');
    const [shipFilter, setShipFilter] = useState<ShipFilter>('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Filter satellites
    const filteredSatellites = satellites.filter(sat => {
        if (satelliteFilter !== 'all' && sat.type !== satelliteFilter) return false;
        if (searchQuery && !sat.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    // Filter ships
    const filteredShips = ships.filter(ship => {
        if (shipFilter === 'commercial' && ship.category !== 'commercial') return false;
        if (shipFilter === 'military' && ship.category !== 'military' && ship.category !== 'government') return false;
        if (shipFilter === 'tanker' && ship.type !== 'tanker') return false;
        if (shipFilter === 'container' && ship.type !== 'container') return false;
        if (searchQuery && !ship.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    const getShipTypeIcon = (type: ShipData['type']) => {
        switch (type) {
            case 'tanker': return '🛢️';
            case 'cargo': return '📦';
            case 'container': return '🚢';
            case 'military': return '⚓';
            case 'patrol': return '🛥️';
            case 'fishing': return '🎣';
            case 'passenger': return '🚢';
            case 'tug': return '🔧';
            default: return '🚤';
        }
    };

    const getSatelliteTypeIcon = (type: SatelliteData['type']) => {
        switch (type) {
            case 'earth_observation': return '🛰️';
            case 'military': return '🎖️';
            case 'communication': return '📡';
            case 'weather': return '🌦️';
            case 'navigation': return '🧭';
            case 'space_station': return '🚀';
            default: return '⭐';
        }
    };

    const getStatusColor = (status: ShipData['status']) => {
        switch (status) {
            case 'underway': return 'bg-green-500';
            case 'anchored': return 'bg-yellow-500';
            case 'moored': return 'bg-blue-500';
            case 'fishing': return 'bg-cyan-500';
            default: return 'bg-gray-500';
        }
    };

    const formatTime = (date: Date | null) => {
        if (!date) return 'Never';
        return date.toLocaleTimeString();
    };

    return (
        <div className="h-full flex flex-col bg-[#0d0d14] text-white">
            {/* Tabs */}
            <div className="flex border-b border-[#1e1e2e]">
                <button
                    className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${activeTab === 'ships'
                            ? 'bg-[#1a1a24] text-cyan-400 border-b-2 border-cyan-400'
                            : 'text-gray-400 hover:text-white'
                        }`}
                    onClick={() => setActiveTab('ships')}
                >
                    🚢 Ships ({ships.length})
                </button>
                <button
                    className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${activeTab === 'satellites'
                            ? 'bg-[#1a1a24] text-purple-400 border-b-2 border-purple-400'
                            : 'text-gray-400 hover:text-white'
                        }`}
                    onClick={() => setActiveTab('satellites')}
                >
                    🛰️ Satellites ({satellites.length})
                </button>
            </div>

            {/* Search */}
            <div className="p-3 border-b border-[#1e1e2e]">
                <input
                    type="text"
                    placeholder={`Search ${activeTab}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 bg-[#111118] border border-[#2a2a3a] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                />
            </div>

            {/* Filters */}
            <div className="p-3 border-b border-[#1e1e2e]">
                {activeTab === 'ships' ? (
                    <div className="flex flex-wrap gap-2">
                        {(['all', 'commercial', 'military', 'tanker', 'container'] as ShipFilter[]).map(filter => (
                            <button
                                key={filter}
                                onClick={() => setShipFilter(filter)}
                                className={`px-2 py-1 text-xs rounded-full capitalize transition-colors ${shipFilter === filter
                                        ? 'bg-cyan-600 text-white'
                                        : 'bg-[#1e1e2e] text-gray-400 hover:bg-[#2a2a3a]'
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {(['all', 'earth_observation', 'military', 'communication', 'weather'] as SatelliteFilter[]).map(filter => (
                            <button
                                key={filter}
                                onClick={() => setSatelliteFilter(filter)}
                                className={`px-2 py-1 text-xs rounded-full capitalize transition-colors ${satelliteFilter === filter
                                        ? 'bg-purple-600 text-white'
                                        : 'bg-[#1e1e2e] text-gray-400 hover:bg-[#2a2a3a]'
                                    }`}
                            >
                                {filter.replace('_', ' ')}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
                {activeTab === 'ships' ? (
                    shipsLoading ? (
                        <div className="p-4 text-center text-gray-500">
                            <div className="animate-spin w-6 h-6 border-2 border-cyan-500 border-t-transparent rounded-full mx-auto mb-2"></div>
                            Loading ships...
                        </div>
                    ) : filteredShips.length === 0 ? (
                        <div className="p-4 text-center text-gray-500">No ships found</div>
                    ) : (
                        <div className="divide-y divide-[#1e1e2e]">
                            {filteredShips.map(ship => (
                                <div
                                    key={ship.mmsi}
                                    className="p-3 hover:bg-[#1a1a24] cursor-pointer transition-colors"
                                    onClick={() => onShipSelect?.(ship)}
                                >
                                    <div className="flex items-start justify-between mb-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg">{getShipTypeIcon(ship.type)}</span>
                                            <div>
                                                <div className="font-medium text-sm">{ship.name}</div>
                                                <div className="text-xs text-gray-500">{ship.flag} • {ship.mmsi}</div>
                                            </div>
                                        </div>
                                        <div className={`w-2 h-2 rounded-full ${getStatusColor(ship.status)}`}></div>
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-400 mt-2">
                                        <span>{ship.speed.toFixed(1)} kn • {ship.heading.toFixed(0)}°</span>
                                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${ship.category === 'military' ? 'bg-red-900/50 text-red-300' :
                                                ship.category === 'government' ? 'bg-yellow-900/50 text-yellow-300' :
                                                    'bg-blue-900/50 text-blue-300'
                                            }`}>
                                            {ship.category.toUpperCase()}
                                        </span>
                                    </div>
                                    {ship.destination && (
                                        <div className="text-xs text-gray-500 mt-1">→ {ship.destination}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )
                ) : (
                    satellitesLoading ? (
                        <div className="p-4 text-center text-gray-500">
                            <div className="animate-spin w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full mx-auto mb-2"></div>
                            Loading satellites...
                        </div>
                    ) : filteredSatellites.length === 0 ? (
                        <div className="p-4 text-center text-gray-500">No satellites found</div>
                    ) : (
                        <div className="divide-y divide-[#1e1e2e]">
                            {filteredSatellites.slice(0, 100).map(sat => (
                                <div
                                    key={sat.noradId}
                                    className="p-3 hover:bg-[#1a1a24] cursor-pointer transition-colors"
                                    onClick={() => onSatelliteSelect?.(sat)}
                                >
                                    <div className="flex items-start justify-between mb-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg">{getSatelliteTypeIcon(sat.type)}</span>
                                            <div>
                                                <div className="font-medium text-sm">{sat.name}</div>
                                                <div className="text-xs text-gray-500">NORAD: {sat.noradId}</div>
                                            </div>
                                        </div>
                                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${sat.type === 'military' ? 'bg-red-900/50 text-red-300' :
                                                sat.type === 'earth_observation' ? 'bg-green-900/50 text-green-300' :
                                                    sat.type === 'communication' ? 'bg-blue-900/50 text-blue-300' :
                                                        'bg-purple-900/50 text-purple-300'
                                            }`}>
                                            {sat.type.replace('_', ' ').toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-400 mt-2">
                                        <span>Alt: {sat.altitude.toFixed(0)} km</span>
                                        <span>{sat.country}</span>
                                        <span>Lat: {sat.latitude.toFixed(2)}°</span>
                                        <span>Lon: {sat.longitude.toFixed(2)}°</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                )}
            </div>

            {/* Footer */}
            <div className="p-2 border-t border-[#1e1e2e] text-xs text-gray-500 text-center">
                Last updated: {formatTime(activeTab === 'ships' ? lastShipUpdate : lastSatelliteUpdate)}
            </div>
        </div>
    );
}

export default TrackingPanel;
