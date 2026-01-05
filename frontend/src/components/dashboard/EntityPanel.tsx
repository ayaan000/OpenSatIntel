'use client';

import { X, MapPin, Clock, Database, ExternalLink, AlertCircle } from 'lucide-react';
import type { InfrastructureEntity } from '@/types';

interface EntityPanelProps {
    entity: InfrastructureEntity;
    onClose: () => void;
}

export default function EntityPanel({ entity, onClose }: EntityPanelProps) {
    const typeLabels: Record<string, string> = {
        oil_field: 'Oil Field',
        refinery: 'Refinery',
        pipeline: 'Pipeline',
        port: 'Port',
        power_plant: 'Power Plant',
        mining_site: 'Mining Site',
    };

    const typeBadgeClasses: Record<string, string> = {
        oil_field: 'badge-oil',
        refinery: 'badge-refinery',
        pipeline: 'badge-pipeline',
        port: 'badge-port',
        power_plant: 'badge-power',
        mining_site: 'badge-mining',
    };

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-dark-border flex items-start justify-between">
                <div>
                    <span className={`badge ${typeBadgeClasses[entity.type] || ''} mb-2`}>
                        {typeLabels[entity.type] || entity.type}
                    </span>
                    <h2 className="text-lg font-semibold text-white">{entity.name}</h2>
                </div>
                <button
                    onClick={onClose}
                    className="p-1.5 hover:bg-dark-surface rounded-lg transition-colors"
                >
                    <X className="w-5 h-5 text-dark-muted" />
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Location */}
                <InfoSection title="Location" icon={<MapPin className="w-4 h-4" />}>
                    {entity.location && (
                        <div className="text-sm font-mono text-dark-muted">
                            {entity.location.coordinates[1].toFixed(4)}°N, {Math.abs(entity.location.coordinates[0]).toFixed(4)}°W
                        </div>
                    )}
                </InfoSection>

                {/* Properties */}
                <InfoSection title="Properties" icon={<Database className="w-4 h-4" />}>
                    <div className="space-y-2">
                        {Object.entries(entity.properties || {}).map(([key, value]) => {
                            if (key === 'id' || key === 'name' || key === 'type') return null;
                            return (
                                <div key={key} className="flex justify-between text-sm">
                                    <span className="text-dark-muted capitalize">{key.replace(/_/g, ' ')}</span>
                                    <span className="text-white">{formatValue(value)}</span>
                                </div>
                            );
                        })}
                    </div>
                </InfoSection>

                {/* Confidence */}
                <InfoSection title="Data Quality" icon={<AlertCircle className="w-4 h-4" />}>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-dark-muted">Confidence</span>
                            <span className="text-white">{Math.round(entity.confidence * 100)}%</span>
                        </div>
                        <div className="w-full bg-dark-surface rounded-full h-2">
                            <div
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${entity.confidence * 100}%` }}
                            />
                        </div>
                    </div>
                </InfoSection>

                {/* Source */}
                <InfoSection title="Data Source" icon={<ExternalLink className="w-4 h-4" />}>
                    <div className="text-sm">
                        <p className="text-white">{entity.source.name}</p>
                        <p className="text-dark-muted text-xs mt-1">
                            Retrieved: {new Date(entity.source.retrievedAt).toLocaleDateString()}
                        </p>
                    </div>
                </InfoSection>

                {/* Last Updated */}
                <InfoSection title="Last Updated" icon={<Clock className="w-4 h-4" />}>
                    <p className="text-sm text-dark-muted">
                        {new Date(entity.lastUpdated).toLocaleString()}
                    </p>
                </InfoSection>
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-dark-border space-y-2">
                <button className="btn btn-primary w-full">
                    View in Report
                </button>
                <button className="btn btn-secondary w-full">
                    Analyze Changes
                </button>
            </div>
        </div>
    );
}

interface InfoSectionProps {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
}

function InfoSection({ title, icon, children }: InfoSectionProps) {
    return (
        <div className="bg-dark-surface/50 rounded-lg p-3 border border-dark-border">
            <div className="flex items-center gap-2 text-dark-muted mb-2">
                {icon}
                <span className="text-xs font-medium uppercase tracking-wider">{title}</span>
            </div>
            {children}
        </div>
    );
}

function formatValue(value: unknown): string {
    if (value === null || value === undefined) return 'N/A';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value === 'number') return value.toLocaleString();
    if (Array.isArray(value)) return value.join(', ');
    return String(value);
}
