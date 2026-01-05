/**
 * Geopolitical Intelligence Component
 * Real-time geopolitical analysis for Venezuela region
 * Updated with current regime change events (Jan 2026)
 */

'use client';

import React, { useState } from 'react';
import {
    AlertTriangle,
    TrendingUp,
    TrendingDown,
    Globe,
    Shield,
    Clock,
    Fuel,
    Users,
    MapPin
} from 'lucide-react';

interface GeopoliticalAlert {
    id: string;
    type: 'critical' | 'warning' | 'info';
    category: 'regime' | 'sanctions' | 'military' | 'energy' | 'diplomatic';
    title: string;
    description: string;
    timestamp: string;
    source?: string;
}

interface ForeignInvestment {
    country: string;
    countryCode: string;
    entity: string;
    investmentType: string;
    status: 'active' | 'suspended' | 'uncertain' | 'terminated';
    value?: string;
    assets: string[];
    notes: string;
    riskLevel: 'critical' | 'high' | 'medium' | 'low';
}

interface SanctionsIndicator {
    id: string;
    name: string;
    status: 'active' | 'partial' | 'suspended' | 'lifted';
    imposedBy: string;
    description: string;
    lastUpdate: string;
}

// CURRENT EVENTS: As of January 4, 2026
const ALERTS: GeopoliticalAlert[] = [
    {
        id: 'alert-001',
        type: 'critical',
        category: 'regime',
        title: 'Maduro Captured - Operation Absolute Resolve',
        description: 'President Nicolás Maduro and wife Cilia Flores captured by US forces on January 3, 2026. Power vacuum developing. Opposition leader Edmundo González poised to claim mandate from 2024 election.',
        timestamp: new Date('2026-01-03T18:00:00Z').toISOString(),
        source: 'Multiple sources'
    },
    {
        id: 'alert-002',
        type: 'critical',
        category: 'diplomatic',
        title: 'US Announces Temporary Administration',
        description: 'Trump administration states intention to "run" Venezuela temporarily for "safe, proper transition" and to access oil reserves. Secretary Rubio suggests enforcing "oil quarantine".',
        timestamp: new Date('2026-01-04T02:00:00Z').toISOString(),
        source: 'White House / State Dept'
    },
    {
        id: 'alert-003',
        type: 'critical',
        category: 'energy',
        title: 'Oil Exports Halted - US Naval Blockade',
        description: 'Complete US blockade on all vessels entering/leaving Venezuelan ports since December 2025. All oil exports suspended. Tankers at terminals unable to depart.',
        timestamp: new Date('2025-12-28T00:00:00Z').toISOString(),
        source: 'USSOUTHCOM'
    },
    {
        id: 'alert-004',
        type: 'warning',
        category: 'sanctions',
        title: 'Chevron License Terminated',
        description: 'General License 41B expired May 27, 2025. Chevron prohibited from operating oilfields or exporting Venezuelan crude. May retain assets/stakes but all operations frozen.',
        timestamp: new Date('2025-05-27T00:00:00Z').toISOString(),
        source: 'OFAC'
    },
    {
        id: 'alert-005',
        type: 'warning',
        category: 'military',
        title: 'Venezuelan Military Response Uncertain',
        description: 'Military command structure unclear following Maduro capture. Some units reportedly loyal to Diosdado Cabello. María Corina Machado called on military to refuse Maduro loyalist orders.',
        timestamp: new Date('2026-01-04T06:00:00Z').toISOString(),
        source: 'Regional Intelligence'
    },
    {
        id: 'alert-006',
        type: 'info',
        category: 'diplomatic',
        title: 'Opposition Positioned for Transition',
        description: 'Edmundo González (in Spain since 2024) and María Corina Machado preparing to claim elected mandate. International community divided on recognition.',
        timestamp: new Date('2026-01-04T08:00:00Z').toISOString(),
        source: 'Diplomatic sources'
    }
];

// Foreign investments and their status post-regime change
const FOREIGN_INVESTMENTS: ForeignInvestment[] = [
    {
        country: 'United States',
        countryCode: 'US',
        entity: 'Chevron Corporation',
        investmentType: 'Joint Ventures with PDVSA',
        status: 'suspended',
        value: '$2.6B assets',
        assets: ['Petroboscan', 'Petroindependiente', 'Petropiar', 'Petroindependencia'],
        notes: 'GL 41B expired May 2025. May retain stakes but no operations. Likely first to resume under new government.',
        riskLevel: 'medium'
    },
    {
        country: 'China',
        countryCode: 'CN',
        entity: 'China Concord Resources Corp (CCRC)',
        investmentType: '20-year Production Sharing',
        status: 'uncertain',
        value: '>$1 billion',
        assets: ['Lago Cinco oilfield', 'Lagunillas Lago oilfield'],
        notes: 'Private Chinese firm signed May 2024. 60 staff deployed. Target: 60,000 bpd by end 2026. Status under new govt uncertain.',
        riskLevel: 'critical'
    },
    {
        country: 'China',
        countryCode: 'CN',
        entity: 'CNPC (State)',
        investmentType: '20-year Development Pact',
        status: 'uncertain',
        value: 'Undisclosed',
        assets: ['Multiple upstream projects'],
        notes: 'State firms ceased direct lifting since 2019 sanctions. 2025 pact with Delcy Rodríguez now in question.',
        riskLevel: 'high'
    },
    {
        country: 'Russia',
        countryCode: 'RU',
        entity: 'Roszarubezhneft (ex-Rosneft)',
        investmentType: 'Joint Ventures - 15yr Extension',
        status: 'uncertain',
        value: '$616 million investment',
        assets: ['Western Venezuela oilfields', 'Target: 91M barrels through 2041'],
        notes: 'Parliament approved extension Nov 2025 to 2041. New government unlikely to honor. Rosneft exited 2020; successor firm.',
        riskLevel: 'critical'
    },
    {
        country: 'India',
        countryCode: 'IN',
        entity: 'Reliance Industries / ONGC Videsh',
        investmentType: 'Crude Purchases / JV Stakes',
        status: 'suspended',
        value: 'Trade relationship',
        assets: ['San Cristobal (ONGC stake)'],
        notes: 'Indian refiners key buyers (20% exports). Rupee payment route. Suspended due to blockade.',
        riskLevel: 'medium'
    },
    {
        country: 'Spain',
        countryCode: 'ES',
        entity: 'Repsol',
        investmentType: 'Joint Ventures',
        status: 'suspended',
        value: 'Minority stakes',
        assets: ['Petroquiriquire', 'Petrocarabobo'],
        notes: 'European sanctions compliant. May benefit from transition if EU supports new govt.',
        riskLevel: 'low'
    }
];

// Updated sanctions status
const SANCTIONS: SanctionsIndicator[] = [
    {
        id: 'sanc-001',
        name: 'US Oil Sector Sanctions (E.O. 13850)',
        status: 'active',
        imposedBy: 'US (OFAC)',
        description: 'Full embargo on Venezuelan oil. Chevron license expired. 25% tariff threat on countries importing VE oil (E.O. 14245).',
        lastUpdate: 'March 2025'
    },
    {
        id: 'sanc-002',
        name: 'Naval Blockade',
        status: 'active',
        imposedBy: 'US Navy / USSOUTHCOM',
        description: 'Total blockade on all vessels entering/leaving Venezuelan ports. Oil exports halted since Dec 2025.',
        lastUpdate: 'December 2025'
    },
    {
        id: 'sanc-003',
        name: 'Individual Sanctions',
        status: 'active',
        imposedBy: 'US, EU, Canada, UK',
        description: '150+ officials under asset freezes and travel bans. Maduro now in US custody.',
        lastUpdate: 'January 2026'
    },
    {
        id: 'sanc-004',
        name: 'Gold & Mining Restrictions',
        status: 'active',
        imposedBy: 'US (OFAC)',
        description: 'Prohibition on gold purchases from Venezuelan government. Arco Minero operations impacted.',
        lastUpdate: 'Active'
    }
];

export function GeopoliticalPanel() {
    const [activeSection, setActiveSection] = useState<'alerts' | 'investments' | 'sanctions' | 'outlook'>('alerts');

    const getAlertIcon = (type: GeopoliticalAlert['type']) => {
        switch (type) {
            case 'critical': return <AlertTriangle className="w-4 h-4 text-red-400" />;
            case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
            case 'info': return <Globe className="w-4 h-4 text-blue-400" />;
        }
    };

    const getAlertBg = (type: GeopoliticalAlert['type']) => {
        switch (type) {
            case 'critical': return 'bg-red-900/30 border-red-700/50';
            case 'warning': return 'bg-yellow-900/20 border-yellow-800/50';
            case 'info': return 'bg-blue-900/20 border-blue-800/50';
        }
    };

    const getStatusColor = (status: ForeignInvestment['status']) => {
        switch (status) {
            case 'active': return 'bg-green-900/50 text-green-300';
            case 'suspended': return 'bg-yellow-900/50 text-yellow-300';
            case 'uncertain': return 'bg-red-900/50 text-red-300';
            case 'terminated': return 'bg-gray-800 text-gray-400';
        }
    };

    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="h-full flex flex-col bg-[#0d0d14] text-white">
            {/* Critical Banner */}
            <div className="bg-red-900/40 border-b border-red-700/50 px-3 py-2">
                <div className="flex items-center gap-2 text-red-300 text-xs font-medium">
                    <AlertTriangle className="w-4 h-4" />
                    REGIME CHANGE IN PROGRESS - Jan 3, 2026
                </div>
            </div>

            {/* Section Tabs */}
            <div className="flex border-b border-[#1e1e2e] text-xs">
                {[
                    { id: 'alerts', label: 'Events', icon: <AlertTriangle className="w-3 h-3" /> },
                    { id: 'investments', label: 'Investments', icon: <Globe className="w-3 h-3" /> },
                    { id: 'sanctions', label: 'Sanctions', icon: <Shield className="w-3 h-3" /> },
                    { id: 'outlook', label: 'Outlook', icon: <TrendingUp className="w-3 h-3" /> },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveSection(tab.id as any)}
                        className={`flex-1 py-2 px-1 flex items-center justify-center gap-1 transition-colors ${activeSection === tab.id
                                ? 'bg-[#1a1a24] text-cyan-400 border-b-2 border-cyan-400'
                                : 'text-gray-500 hover:text-white'
                            }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto p-3">
                {/* Events/Alerts Section */}
                {activeSection === 'alerts' && (
                    <div className="space-y-2">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-gray-500 uppercase tracking-wider">Breaking Events</span>
                            <span className="text-xs text-red-400">{ALERTS.filter(a => a.type === 'critical').length} Critical</span>
                        </div>
                        {ALERTS.map(alert => (
                            <div key={alert.id} className={`p-2.5 rounded-lg border ${getAlertBg(alert.type)}`}>
                                <div className="flex items-start gap-2">
                                    {getAlertIcon(alert.type)}
                                    <div className="flex-1 min-w-0">
                                        <div className="font-medium text-xs mb-1">{alert.title}</div>
                                        <p className="text-xs text-gray-400 leading-relaxed">{alert.description}</p>
                                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1.5">
                                            <Clock className="w-3 h-3" />
                                            {formatTime(alert.timestamp)}
                                            {alert.source && <span>• {alert.source}</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Foreign Investments Section */}
                {activeSection === 'investments' && (
                    <div className="space-y-2">
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                            Foreign Oil Investments At Risk
                        </div>
                        {FOREIGN_INVESTMENTS.map(inv => (
                            <div key={inv.entity} className="p-2.5 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                                <div className="flex items-center justify-between mb-1.5">
                                    <div className="flex items-center gap-2">
                                        <span className="text-base">{getFlagEmoji(inv.countryCode)}</span>
                                        <span className="font-medium text-xs">{inv.entity}</span>
                                    </div>
                                    <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getStatusColor(inv.status)}`}>
                                        {inv.status.toUpperCase()}
                                    </span>
                                </div>
                                <div className="text-xs text-gray-500 mb-1.5">{inv.investmentType}</div>
                                {inv.value && (
                                    <div className="text-xs text-cyan-400 mb-1.5">{inv.value}</div>
                                )}
                                <div className="flex flex-wrap gap-1 mb-1.5">
                                    {inv.assets.slice(0, 2).map(asset => (
                                        <span key={asset} className="px-1.5 py-0.5 bg-[#1e1e2e] rounded text-xs text-gray-400">
                                            {asset}
                                        </span>
                                    ))}
                                    {inv.assets.length > 2 && (
                                        <span className="px-1.5 py-0.5 text-xs text-gray-500">+{inv.assets.length - 2}</span>
                                    )}
                                </div>
                                <p className="text-xs text-gray-500 leading-relaxed">{inv.notes}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Sanctions Section */}
                {activeSection === 'sanctions' && (
                    <div className="space-y-2">
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                            Active Sanctions Regimes
                        </div>
                        {SANCTIONS.map(sanction => (
                            <div key={sanction.id} className="p-2.5 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="font-medium text-xs">{sanction.name}</span>
                                    <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${sanction.status === 'active' ? 'bg-red-900/50 text-red-300' :
                                            sanction.status === 'partial' ? 'bg-yellow-900/50 text-yellow-300' :
                                                'bg-green-900/50 text-green-300'
                                        }`}>
                                        {sanction.status.toUpperCase()}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1.5">
                                    <Shield className="w-3 h-3" />
                                    {sanction.imposedBy} • {sanction.lastUpdate}
                                </div>
                                <p className="text-xs text-gray-400">{sanction.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Outlook Section */}
                {activeSection === 'outlook' && (
                    <div className="space-y-3">
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                            Oil Sector Outlook
                        </div>

                        {/* Current Production */}
                        <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                            <div className="text-xs text-gray-500 mb-1">Current Production (Pre-Blockade)</div>
                            <div className="text-xl font-bold text-white">~900,000 bpd</div>
                            <div className="flex items-center gap-1 text-xs text-red-400 mt-1">
                                <TrendingDown className="w-3 h-3" />
                                Down from 2M bpd (2015)
                            </div>
                        </div>

                        {/* Scenario Analysis */}
                        <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                            <div className="text-xs text-gray-500 mb-2">Post-Transition Scenarios</div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400">1-2 Year (Operational Tweaks)</span>
                                    <span className="text-xs font-bold text-green-400">2.0M bpd</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400">5 Year (Major Investment)</span>
                                    <span className="text-xs font-bold text-cyan-400">2.5M bpd</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-400">10 Year (Full Rebuild)</span>
                                    <span className="text-xs font-bold text-white">3.5M bpd</span>
                                </div>
                            </div>
                        </div>

                        {/* Key Questions */}
                        <div className="p-3 rounded-lg bg-amber-900/20 border border-amber-800/50">
                            <div className="text-xs font-medium text-amber-300 mb-2">Critical Uncertainties</div>
                            <ul className="text-xs text-gray-400 space-y-1.5">
                                <li>• Will new govt honor China/Russia contracts?</li>
                                <li>• When will US lift sanctions/blockade?</li>
                                <li>• Chevron first back, or new entrants?</li>
                                <li>• Military factions create instability?</li>
                                <li>• Requires $20B+ infrastructure rebuild</li>
                            </ul>
                        </div>

                        {/* Winners/Losers */}
                        <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2e]">
                            <div className="text-xs text-gray-500 mb-2">Potential Winners/Losers</div>
                            <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                    <TrendingUp className="w-3 h-3 text-green-400" />
                                    <span className="text-xs text-gray-300">Chevron, US Gulf refiners, Repsol</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <TrendingDown className="w-3 h-3 text-red-400" />
                                    <span className="text-xs text-gray-300">CCRC, Roszarubezhneft, Chinese refiners</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="p-2 border-t border-[#1e1e2e] text-xs text-gray-600 text-center">
                OSINT Analysis • Not for Operational Use • Updated Jan 4, 2026
            </div>
        </div>
    );
}

function getFlagEmoji(countryCode: string): string {
    const flags: Record<string, string> = {
        CN: '🇨🇳', RU: '🇷🇺', US: '🇺🇸', IN: '🇮🇳', ES: '🇪🇸', VE: '🇻🇪',
    };
    return flags[countryCode] || '🏳️';
}

export default GeopoliticalPanel;
