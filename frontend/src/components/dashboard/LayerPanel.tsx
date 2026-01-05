'use client';

import { Eye, EyeOff, Layers } from 'lucide-react';
import type { LayerConfig } from '@/types';

interface LayerPanelProps {
    layers: LayerConfig[];
    onLayerToggle: (layerId: string) => void;
}

export default function LayerPanel({ layers, onLayerToggle }: LayerPanelProps) {
    // Group layers by type
    const infrastructureLayers = layers.filter(l => l.type === 'infrastructure');
    const trackingLayers = layers.filter(l => l.type === 'tracking');
    const imageryLayers = layers.filter(l => l.type === 'imagery');

    return (
        <div className="p-4">
            <div className="flex items-center gap-2 mb-4">
                <Layers className="w-4 h-4 text-primary" />
                <h2 className="text-sm font-semibold">Data Layers</h2>
            </div>

            {/* Infrastructure Layers */}
            <LayerGroup title="Infrastructure" layers={infrastructureLayers} onToggle={onLayerToggle} />

            {/* Tracking Layers */}
            <LayerGroup title="Tracking" layers={trackingLayers} onToggle={onLayerToggle} />

            {/* Imagery Layers */}
            <LayerGroup title="Imagery" layers={imageryLayers} onToggle={onLayerToggle} />
        </div>
    );
}

interface LayerGroupProps {
    title: string;
    layers: LayerConfig[];
    onToggle: (layerId: string) => void;
}

function LayerGroup({ title, layers, onToggle }: LayerGroupProps) {
    if (layers.length === 0) return null;

    return (
        <div className="mb-4">
            <h3 className="text-xs font-medium text-dark-muted uppercase tracking-wider mb-2">
                {title}
            </h3>
            <div className="space-y-1">
                {layers.map(layer => (
                    <LayerItem key={layer.id} layer={layer} onToggle={onToggle} />
                ))}
            </div>
        </div>
    );
}

interface LayerItemProps {
    layer: LayerConfig;
    onToggle: (layerId: string) => void;
}

function LayerItem({ layer, onToggle }: LayerItemProps) {
    return (
        <button
            onClick={() => onToggle(layer.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${layer.visible
                    ? 'bg-primary/10 border border-primary/30'
                    : 'bg-dark-surface/50 border border-transparent hover:bg-dark-surface'
                }`}
        >
            {/* Layer color indicator */}
            {layer.style?.color && (
                <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: layer.style.color }}
                />
            )}

            {/* Layer name */}
            <span className={`flex-1 text-sm text-left ${layer.visible ? 'text-white' : 'text-dark-muted'}`}>
                {layer.name}
            </span>

            {/* Visibility icon */}
            {layer.visible ? (
                <Eye className="w-4 h-4 text-primary" />
            ) : (
                <EyeOff className="w-4 h-4 text-dark-muted" />
            )}
        </button>
    );
}
