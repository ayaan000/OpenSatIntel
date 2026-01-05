'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import {
    Satellite,
    Map,
    Layers,
    FileText,
    ChevronLeft,
    ChevronRight,
    Ship,
    Fuel,
    Anchor,
    Zap,
    Factory,
    RefreshCw,
    Download,
    Clock,
    Radio,
    AlertTriangle,
    Shield,
    Globe
} from 'lucide-react';
import MapView from '@/components/maps/MapView';
import LayerPanel from '@/components/dashboard/LayerPanel';
import EntityPanel from '@/components/dashboard/EntityPanel';
import TimelineControl from '@/components/dashboard/TimelineControl';
import TrackingPanel from '@/components/tracking/TrackingPanel';
import GeopoliticalPanel from '@/components/intelligence/GeopoliticalPanel';
import { useLiveSatellites } from '@/hooks/useLiveSatellites';
import { useLiveShips } from '@/hooks/useLiveShips';
import { VENEZUELA_CONFIG } from './config';
import type { LayerConfig, InfrastructureEntity } from '@/types';

type ViewMode = 'tracking' | 'intel' | 'layers';

export default function VenezuelaDashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [rightPanelOpen, setRightPanelOpen] = useState(false);
    const [selectedEntity, setSelectedEntity] = useState<InfrastructureEntity | null>(null);
    const [layers, setLayers] = useState<LayerConfig[]>(VENEZUELA_CONFIG.layers);
    const [mapMode, setMapMode] = useState<'2d' | '3d'>('2d');
    const [currentTime, setCurrentTime] = useState(new Date());
    const [viewMode, setViewMode] = useState<ViewMode>('intel');

    // Live tracking data
    const {
        satellites,
        loading: satellitesLoading,
        lastUpdate: lastSatelliteUpdate,
        refetch: refetchSatellites
    } = useLiveSatellites(['stations', 'visual', 'weather', 'resource']);

    const {
        ships,
        loading: shipsLoading,
        lastUpdate: lastShipUpdate,
        stats: shipStats,
        refetch: refetchShips
    } = useLiveShips();

    const handleLayerToggle = useCallback((layerId: string) => {
        setLayers(prev => prev.map(layer =>
            layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
        ));
    }, []);

    const handleEntitySelect = useCallback((entity: InfrastructureEntity | null) => {
        setSelectedEntity(entity);
        setRightPanelOpen(!!entity);
    }, []);

    const handleRefreshTracking = () => {
        refetchSatellites();
        refetchShips();
    };

    // Risk counts
    const highRiskVessels = ships.filter(s => s.sanctionsRisk === 'high').length;
    const medRiskVessels = ships.filter(s => s.sanctionsRisk === 'medium').length;

    return (
        <div className="h-screen flex flex-col bg-[#0a0a0f] overflow-hidden">
            {/* Top Navigation Bar */}
            <nav className="h-14 border-b border-[#1e1e2e] bg-[#111118]/80 backdrop-blur-lg flex items-center px-4 z-50">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                        <ChevronLeft className="w-4 h-4" />
                        <Satellite className="w-5 h-5 text-indigo-500" />
                    </Link>

                    <div className="h-6 w-px bg-[#1e1e2e]" />

                    <div>
                        <h1 className="text-sm font-medium text-white">Venezuela</h1>
                        <p className="text-xs text-gray-500">Geopolitical Intelligence</p>
                    </div>
                </div>

                <div className="flex-1" />

                {/* Risk Alert Indicator */}
                {highRiskVessels > 0 && (
                    <div className="flex items-center gap-2 bg-red-900/30 border border-red-800/50 rounded-lg px-3 py-1.5 mr-4">
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                        <span className="text-xs text-red-300 font-medium">
                            {highRiskVessels} High-Risk Vessels
                        </span>
                    </div>
                )}

                {/* Live indicator */}
                <div className="flex items-center gap-2 bg-[#111118] rounded-lg border border-[#1e1e2e] px-3 py-1.5 mr-4">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-xs text-green-400 font-medium">LIVE</span>
                    <div className="h-3 w-px bg-[#2a2a3a] mx-1" />
                    <span className="text-xs text-gray-500">{ships.length} ships</span>
                </div>

                {/* Center Controls */}
                <div className="flex items-center gap-2 bg-[#111118] rounded-lg border border-[#1e1e2e] p-1">
                    <button
                        onClick={() => setMapMode('2d')}
                        className={`px-3 py-1.5 rounded text-sm transition-colors ${mapMode === '2d' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <Map className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setMapMode('3d')}
                        className={`px-3 py-1.5 rounded text-sm transition-colors ${mapMode === '3d' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        <Satellite className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex-1" />

                {/* Right Actions */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleRefreshTracking}
                        className="p-2 rounded-lg border border-[#1e1e2e] text-gray-400 hover:text-white hover:bg-[#1e1e2e] transition-colors"
                        title="Refresh tracking data"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>

                    <button className="px-3 py-1.5 rounded-lg border border-[#1e1e2e] text-gray-400 hover:text-white hover:bg-[#1e1e2e] transition-colors flex items-center gap-2 text-sm">
                        <Download className="w-4 h-4" />
                        Export
                    </button>

                    <button className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center gap-2 text-sm">
                        <FileText className="w-4 h-4" />
                        Generate Report
                    </button>
                </div>
            </nav>

            <div className="flex-1 flex overflow-hidden">
                {/* Left Sidebar */}
                <aside
                    className={`${sidebarOpen ? 'w-80' : 'w-0'
                        } border-r border-[#1e1e2e] bg-[#0d0d14] transition-all duration-300 overflow-hidden flex flex-col`}
                >
                    {/* View Mode Tabs */}
                    <div className="flex border-b border-[#1e1e2e]">
                        <button
                            onClick={() => setViewMode('intel')}
                            className={`flex-1 py-2.5 px-2 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 ${viewMode === 'intel'
                                ? 'bg-[#1a1a24] text-amber-400 border-b-2 border-amber-400'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Intel
                        </button>
                        <button
                            onClick={() => setViewMode('tracking')}
                            className={`flex-1 py-2.5 px-2 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 ${viewMode === 'tracking'
                                ? 'bg-[#1a1a24] text-cyan-400 border-b-2 border-cyan-400'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <Radio className="w-3.5 h-3.5" />
                            Tracking
                        </button>
                        <button
                            onClick={() => setViewMode('layers')}
                            className={`flex-1 py-2.5 px-2 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 ${viewMode === 'layers'
                                ? 'bg-[#1a1a24] text-indigo-400 border-b-2 border-indigo-400'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <Layers className="w-3.5 h-3.5" />
                            Layers
                        </button>
                    </div>

                    <div className="flex-1 overflow-hidden">
                        {viewMode === 'intel' && <GeopoliticalPanel />}
                        {viewMode === 'tracking' && (
                            <TrackingPanel
                                satellites={satellites}
                                ships={ships}
                                satellitesLoading={satellitesLoading}
                                shipsLoading={shipsLoading}
                                lastSatelliteUpdate={lastSatelliteUpdate}
                                lastShipUpdate={lastShipUpdate}
                            />
                        )}
                        {viewMode === 'layers' && (
                            <div className="flex flex-col h-full">
                                <div className="flex-1 overflow-y-auto">
                                    <LayerPanel
                                        layers={layers}
                                        onLayerToggle={handleLayerToggle}
                                    />
                                </div>
                                <div className="p-4 border-t border-[#1e1e2e]">
                                    <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                                        Infrastructure
                                    </h3>
                                    <div className="grid grid-cols-2 gap-2">
                                        <StatCard label="Oil Fields" value={VENEZUELA_CONFIG.stats.oilFields} icon={<Fuel className="w-3 h-3" />} />
                                        <StatCard label="Refineries" value={VENEZUELA_CONFIG.stats.refineries} icon={<Factory className="w-3 h-3" />} />
                                        <StatCard label="Ports" value={VENEZUELA_CONFIG.stats.ports} icon={<Anchor className="w-3 h-3" />} />
                                        <StatCard label="Power Plants" value={VENEZUELA_CONFIG.stats.powerPlants} icon={<Zap className="w-3 h-3" />} />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </aside>

                {/* Toggle Sidebar Button */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-40 bg-[#111118] border border-[#1e1e2e] rounded-r-lg p-1.5 text-gray-400 hover:text-white transition-colors"
                    style={{ left: sidebarOpen ? '320px' : '0' }}
                >
                    {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>

                {/* Main Map Area */}
                <main className="flex-1 relative">
                    <MapView
                        region={VENEZUELA_CONFIG}
                        layers={layers}
                        mode={mapMode}
                        onEntitySelect={handleEntitySelect}
                        ships={ships}
                        satellites={satellites}
                    />

                    {/* Timeline Control */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
                        <TimelineControl
                            currentTime={currentTime}
                            onTimeChange={setCurrentTime}
                        />
                    </div>

                    {/* Geopolitical Stats Overlay */}
                    <div className="absolute top-4 right-4 z-30">
                        <div className="bg-[#111118]/90 backdrop-blur-lg border border-[#1e1e2e] rounded-xl p-4 min-w-[220px]">
                            <h4 className="text-xs font-medium text-gray-500 mb-3 flex items-center gap-2">
                                <Shield className="w-3 h-3" />
                                MARITIME INTEL
                            </h4>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400 flex items-center gap-2">
                                        <AlertTriangle className="w-3 h-3 text-red-400" />
                                        High Risk
                                    </span>
                                    <span className="text-sm font-bold text-red-400">{highRiskVessels}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400 flex items-center gap-2">
                                        <AlertTriangle className="w-3 h-3 text-yellow-400" />
                                        Medium Risk
                                    </span>
                                    <span className="text-sm font-bold text-yellow-400">{medRiskVessels}</span>
                                </div>
                                <div className="h-px bg-[#1e1e2e] my-2" />
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400 flex items-center gap-2">
                                        <span className="text-sm">🇨🇳</span>
                                        China
                                    </span>
                                    <span className="text-sm font-bold text-white">{shipStats.byFlag?.CN || 0}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400 flex items-center gap-2">
                                        <span className="text-sm">🇷🇺</span>
                                        Russia
                                    </span>
                                    <span className="text-sm font-bold text-white">{shipStats.byFlag?.RU || 0}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400 flex items-center gap-2">
                                        <span className="text-sm">🇮🇷</span>
                                        Iran
                                    </span>
                                    <span className="text-sm font-bold text-white">{shipStats.byFlag?.IR || 0}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400 flex items-center gap-2">
                                        <span className="text-sm">🇺🇸</span>
                                        USA
                                    </span>
                                    <span className="text-sm font-bold text-white">{shipStats.byFlag?.US || 0}</span>
                                </div>
                                <div className="h-px bg-[#1e1e2e] my-2" />
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400 flex items-center gap-2">
                                        <Fuel className="w-3 h-3 text-amber-400" />
                                        Oil Tankers
                                    </span>
                                    <span className="text-sm font-bold text-white">{shipStats.tankers}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400 flex items-center gap-2">
                                        <Shield className="w-3 h-3 text-red-400" />
                                        Military
                                    </span>
                                    <span className="text-sm font-bold text-white">{shipStats.military}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Legend with sanctions */}
                    <div className="absolute bottom-4 right-4 z-30">
                        <div className="bg-[#111118]/90 backdrop-blur-lg border border-[#1e1e2e] rounded-xl p-3">
                            <h4 className="text-xs font-medium text-gray-500 mb-2">Ship Risk</h4>
                            <div className="space-y-1">
                                <LegendItem color="bg-red-500" label="High Risk (Sanctioned)" />
                                <LegendItem color="bg-yellow-500" label="Medium Risk" />
                                <LegendItem color="bg-cyan-500" label="Commercial" />
                                <LegendItem color="bg-green-500" label="Government" />
                            </div>
                        </div>
                    </div>
                </main>

                {/* Right Panel - Entity Details */}
                {rightPanelOpen && selectedEntity && (
                    <aside className="w-80 border-l border-[#1e1e2e] bg-[#0d0d14] overflow-y-auto">
                        <EntityPanel
                            entity={selectedEntity}
                            onClose={() => {
                                setSelectedEntity(null);
                                setRightPanelOpen(false);
                            }}
                        />
                    </aside>
                )}
            </div>
        </div>
    );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
    return (
        <div className="bg-[#111118] rounded-lg p-2 border border-[#1e1e2e]">
            <div className="flex items-center gap-1.5 text-gray-500 mb-1">
                {icon}
                <span className="text-xs">{label}</span>
            </div>
            <p className="text-lg font-bold text-white">{value}</p>
        </div>
    );
}

function LegendItem({ color, label }: { color: string; label: string }) {
    return (
        <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${color}`} />
            <span className="text-xs text-gray-400">{label}</span>
        </div>
    );
}
