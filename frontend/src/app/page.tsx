import Link from 'next/link';
import { Satellite, Globe, Ship, Plane, Factory, FileText, Map, Database, Activity } from 'lucide-react';

export default function HomePage() {
    return (
        <main className="min-h-screen bg-dark-bg">
            {/* Navigation */}
            <nav className="border-b border-dark-border bg-dark-surface/50 backdrop-blur-lg sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent-cyan flex items-center justify-center">
                                <Satellite className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-white">OpenSatIntel</h1>
                                <p className="text-xs text-dark-muted">Geospatial Intelligence</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <Link href="/dashboard" className="text-dark-muted hover:text-white transition-colors">
                                Dashboard
                            </Link>
                            <Link href="/regions" className="text-dark-muted hover:text-white transition-colors">
                                Regions
                            </Link>
                            <Link href="/reports" className="text-dark-muted hover:text-white transition-colors">
                                Reports
                            </Link>
                            <Link href="/docs" className="text-dark-muted hover:text-white transition-colors">
                                Docs
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative py-24 px-6 overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl opacity-50" />

                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                        <Activity className="w-4 h-4 text-primary" />
                        <span className="text-sm text-primary">Open-Source Intelligence Platform</span>
                    </div>

                    <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                        <span className="gradient-text">Satellite Intelligence</span>
                        <br />
                        <span className="text-white">for Everyone</span>
                    </h2>

                    <p className="text-xl text-dark-muted max-w-2xl mx-auto mb-10">
                        Aggregate open satellite, aviation, maritime, and infrastructure data
                        to generate region-based intelligence dashboards and reports.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/regions/venezuela"
                            className="btn btn-primary flex items-center gap-2 text-lg px-8 py-3"
                        >
                            <Map className="w-5 h-5" />
                            Explore Venezuela
                        </Link>
                        <Link
                            href="/docs"
                            className="btn btn-secondary flex items-center gap-2 text-lg px-8 py-3"
                        >
                            <FileText className="w-5 h-5" />
                            Documentation
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-2xl font-bold text-center mb-12">Platform Capabilities</h3>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Satellite Imagery */}
                        <FeatureCard
                            icon={<Satellite className="w-6 h-6" />}
                            title="Satellite Imagery"
                            description="Access NASA GIBS, Sentinel-2, Landsat, and MODIS/VIIRS imagery with temporal analysis."
                            color="primary"
                        />

                        {/* Infrastructure */}
                        <FeatureCard
                            icon={<Factory className="w-6 h-6" />}
                            title="Infrastructure Mapping"
                            description="Monitor oil fields, refineries, pipelines, ports, power plants, and mining operations."
                            color="orange"
                        />

                        {/* Maritime */}
                        <FeatureCard
                            icon={<Ship className="w-6 h-6" />}
                            title="Maritime Tracking"
                            description="Track vessel movements with AIS data from NOAA historical datasets."
                            color="cyan"
                        />

                        {/* Aviation */}
                        <FeatureCard
                            icon={<Plane className="w-6 h-6" />}
                            title="Aviation Monitoring"
                            description="Monitor aircraft with ADS-B data from OpenSky Network."
                            color="green"
                        />

                        {/* Space Objects */}
                        <FeatureCard
                            icon={<Globe className="w-6 h-6" />}
                            title="Space Objects"
                            description="Track satellites with CelesTrak TLEs and predict observation windows."
                            color="purple"
                        />

                        {/* Reports */}
                        <FeatureCard
                            icon={<FileText className="w-6 h-6" />}
                            title="Automated Reports"
                            description="Generate infrastructure status, energy signals, and activity summaries."
                            color="blue"
                        />
                    </div>
                </div>
            </section>

            {/* Data Sources */}
            <section className="py-16 px-6 bg-dark-surface/30">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h3 className="text-2xl font-bold mb-4">Open Data Sources</h3>
                        <p className="text-dark-muted">All data is free, open, and legally accessible</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {[
                            { name: 'NASA GIBS', type: 'Imagery' },
                            { name: 'Sentinel-2', type: 'ESA' },
                            { name: 'Landsat 8/9', type: 'USGS' },
                            { name: 'CelesTrak', type: 'TLEs' },
                            { name: 'OpenSky', type: 'ADS-B' },
                            { name: 'NOAA AIS', type: 'Maritime' },
                        ].map((source) => (
                            <div
                                key={source.name}
                                className="panel p-4 text-center hover:border-primary/50 transition-colors"
                            >
                                <Database className="w-8 h-8 mx-auto mb-2 text-primary" />
                                <p className="font-medium text-sm">{source.name}</p>
                                <p className="text-xs text-dark-muted">{source.type}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Venezuela Focus */}
            <section className="py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="panel overflow-hidden">
                        <div className="md:flex">
                            <div className="md:w-1/2 p-8">
                                <span className="badge badge-oil mb-4">First Region</span>
                                <h3 className="text-3xl font-bold mb-4">Venezuela Analysis</h3>
                                <p className="text-dark-muted mb-6">
                                    Comprehensive monitoring of Venezuelan infrastructure including the Orinoco Belt,
                                    Lake Maracaibo, PDVSA facilities, and key maritime/aviation activity.
                                </p>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-infra-oil" />
                                        <span className="text-sm">Oil Fields</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-infra-refinery" />
                                        <span className="text-sm">Refineries</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-infra-pipeline" />
                                        <span className="text-sm">Pipelines</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-infra-port" />
                                        <span className="text-sm">Ports</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-infra-power" />
                                        <span className="text-sm">Power Plants</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-infra-mining" />
                                        <span className="text-sm">Mining Zones</span>
                                    </div>
                                </div>

                                <Link
                                    href="/regions/venezuela"
                                    className="btn btn-primary inline-flex items-center gap-2"
                                >
                                    <Map className="w-4 h-4" />
                                    Open Venezuela Dashboard
                                </Link>
                            </div>

                            <div className="md:w-1/2 bg-gradient-to-br from-primary/20 to-accent-cyan/10 min-h-[300px] flex items-center justify-center">
                                <div className="text-center p-8">
                                    <Globe className="w-24 h-24 mx-auto text-primary/50 animate-spin-slow" />
                                    <p className="mt-4 text-dark-muted">Interactive Globe View</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-dark-border">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-3">
                            <Satellite className="w-6 h-6 text-primary" />
                            <span className="font-bold">OpenSatIntel</span>
                        </div>
                        <p className="text-sm text-dark-muted text-center">
                            Built for transparency. Designed for research. Open to all.
                        </p>
                        <div className="flex items-center gap-4 text-dark-muted">
                            <Link href="/docs/ethics" className="hover:text-white transition-colors">Ethics</Link>
                            <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
                            <a href="https://github.com" className="hover:text-white transition-colors">GitHub</a>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    );
}

function FeatureCard({
    icon,
    title,
    description,
    color
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    color: string;
}) {
    const colorClasses: Record<string, string> = {
        primary: 'from-primary/20 to-primary/5 border-primary/30',
        cyan: 'from-accent-cyan/20 to-accent-cyan/5 border-accent-cyan/30',
        green: 'from-accent-green/20 to-accent-green/5 border-accent-green/30',
        orange: 'from-accent-orange/20 to-accent-orange/5 border-accent-orange/30',
        purple: 'from-accent-purple/20 to-accent-purple/5 border-accent-purple/30',
        blue: 'from-accent-blue/20 to-accent-blue/5 border-accent-blue/30',
    };

    return (
        <div className={`panel p-6 bg-gradient-to-br ${colorClasses[color]} hover:scale-[1.02] transition-transform`}>
            <div className="w-12 h-12 rounded-xl bg-dark-surface/80 flex items-center justify-center mb-4">
                {icon}
            </div>
            <h4 className="text-lg font-semibold mb-2">{title}</h4>
            <p className="text-sm text-dark-muted">{description}</p>
        </div>
    );
}
