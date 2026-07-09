import React from 'react';

const VendorDiscovery: React.FC = () => {


    return (
        <div className="p-margin-desktop max-w-container-max mx-auto h-full overflow-y-auto">
                    {/* Page Header */}
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-label-caps text-tertiary-fixed-dim animate-ai-pulse">
                                    ✧ DISCOVERY ENGINE ACTIVE
                                </span>
                            </div>
                            <h2 className="text-headline-lg font-headline-lg">
                                Vendor Matching <span className="text-on-surface-variant font-normal">/ Heavy Machinery</span>
                            </h2>
                        </div>
                        <div className="flex gap-3">
                            <button className="bg-graphite-muted border border-graphite-border text-on-surface px-4 py-2 flex items-center gap-2 hover:bg-surface-container-high transition-colors text-body-md rounded-lg">
                                <span className="material-symbols-outlined text-sm">filter_list</span>
                                Parameters
                            </button>
                            <button className="bg-secondary-container text-on-secondary px-4 py-2 flex items-center gap-2 hover:opacity-90 transition-opacity font-bold text-body-md rounded-lg">
                                <span className="material-symbols-outlined text-sm">rocket_launch</span>
                                Initiate Bulk RFQ
                            </button>
                        </div>
                    </div>

                    {/* Bento Grid - Filters and Active Discovery */}
                    <div className="grid grid-cols-12 gap-6 mb-12">
                        {/* AI Reasoning Insight Card */}
                        <div className="col-span-12 lg:col-span-4 bg-surface-container border-l-4 border-tertiary-fixed-dim p-6 rounded-lg relative overflow-hidden ai-glow">
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="material-symbols-outlined text-tertiary-fixed-dim">psychology</span>
                                    <span className="text-label-caps text-on-surface">AI MATCH REASONING</span>
                                </div>
                                <p className="text-body-md text-on-surface-variant mb-4 leading-relaxed">
                                    Currently optimizing for <span className="text-on-surface font-bold">Tier 1 Reliability</span> and{' '}
                                    <span className="text-on-surface font-bold">Proximity to Gujarat Logistics Hub</span>. Weights adjusted based on recent supply chain disruptions in the northern corridor.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="bg-tertiary-container/50 border border-tertiary-fixed-dim/30 px-2 py-1 text-label-caps text-tertiary-fixed-dim rounded">
                                        89% CONFIDENCE
                                    </span>
                                    <span className="bg-graphite-muted px-2 py-1 text-label-caps text-on-surface-variant rounded">
                                        DYNAMIC RE-RANKING
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Active Filters */}
                        <div className="col-span-12 lg:col-span-8 bg-surface-container border border-graphite-border p-6 rounded-lg">
                            <div className="grid grid-cols-3 gap-6">
                                <div>
                                    <p className="text-label-caps text-on-surface-variant mb-2">MACHINERY CATEGORY</p>
                                    <div className="flex items-center justify-between p-2 bg-background border border-graphite-border rounded text-body-md">
                                        <span>CNC Milling Centers</span>
                                        <span className="material-symbols-outlined text-sm">expand_more</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-label-caps text-on-surface-variant mb-2">COMPLIANCE STRATA</p>
                                    <div className="flex items-center justify-between p-2 bg-background border border-graphite-border rounded text-body-md">
                                        <span>CE, ISO 9001:2015</span>
                                        <span className="material-symbols-outlined text-sm">expand_more</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-label-caps text-on-surface-variant mb-2">MAX LEAD TIME</p>
                                    <div className="flex items-center justify-between p-2 bg-background border border-graphite-border rounded text-body-md">
                                        <span>&lt; 45 Days</span>
                                        <span className="material-symbols-outlined text-sm">expand_more</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t border-graphite-border flex gap-2">
                                <span className="bg-secondary-container/20 border border-secondary-container text-secondary px-3 py-1 text-body-sm rounded-full flex items-center gap-2">
                                    Gujarat Region <button className="material-symbols-outlined text-xs">close</button>
                                </span>
                                <span className="bg-surface-container-high border border-graphite-border text-on-surface-variant px-3 py-1 text-body-sm rounded-full flex items-center gap-2">
                                    In-Stock Only <button className="material-symbols-outlined text-xs">close</button>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Vendor Cards List */}
                    <div className="space-y-4">
                        {/* Vendor Card 1 */}
                        <div className="bg-surface-container border border-graphite-border rounded-lg p-6 flex flex-col md:flex-row gap-6 hover:border-tertiary-fixed-dim transition-all duration-300 group">
                            <div className="w-full md:w-48 h-32 rounded bg-graphite-muted border border-graphite-border overflow-hidden shrink-0">
                                <img
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    alt="Precision Dynamics Ltd."
                                    src="/assets/vendor-1.png"
                                />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="text-headline-md font-headline-md mb-1">Precision Dynamics Ltd.</h3>
                                        <div className="flex items-center gap-3">
                                            <span className="flex items-center gap-1 text-on-surface-variant text-body-sm">
                                                <span className="material-symbols-outlined text-sm">location_on</span> Ahmedabad, India
                                            </span>
                                            <span className="text-graphite-border">|</span>
                                            <span className="flex items-center gap-1 text-on-surface-variant text-body-sm">
                                                <span className="material-symbols-outlined text-sm">verified</span> Preferred Tier 1
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-headline-lg font-headline-lg text-tertiary leading-none">98.4%</div>
                                        <div className="text-label-caps text-on-surface-variant">MATCH SCORE</div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {/* AI Badges */}
                                    <div
                                        className="flex items-center gap-1 px-2 py-1 bg-tertiary-container/30 border border-tertiary-fixed-dim/40 rounded text-label-caps text-tertiary-fixed-dim ai-glow"
                                        title="High Prediction Confidence"
                                    >
                                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                                            auto_awesome
                                        </span>
                                        CE CERTIFIED
                                    </div>
                                    <div
                                        className="flex items-center gap-1 px-2 py-1 bg-tertiary-container/30 border border-tertiary-fixed-dim/40 rounded text-label-caps text-tertiary-fixed-dim"
                                        title="High Prediction Confidence"
                                    >
                                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                                            auto_awesome
                                        </span>
                                        GUJARAT HUB
                                    </div>
                                    {/* System Facts */}
                                    <div className="flex items-center gap-1 px-2 py-1 bg-graphite-muted border border-graphite-border rounded text-label-caps text-on-surface-variant">
                                        <span className="material-symbols-outlined text-xs">calendar_today</span>
                                        30D LEAD TIME
                                    </div>
                                    <div className="flex items-center gap-1 px-2 py-1 bg-graphite-muted border border-graphite-border rounded text-label-caps text-on-surface-variant">
                                        <span className="material-symbols-outlined text-xs">payments</span>
                                        NET-60 TERMS
                                    </div>
                                </div>
                            </div>
                            <div className="w-full md:w-64 border-l border-graphite-border pl-0 md:pl-6 flex flex-col justify-between">
                                <div>
                                    <p className="text-label-caps text-on-surface-variant mb-2">RISK ASSESSMENT</p>
                                    <div className="flex items-center gap-2">
                                        <div className="h-1.5 flex-1 bg-graphite-muted rounded-full overflow-hidden">
                                            <div className="h-full bg-status-ok w-[92%]"></div>
                                        </div>
                                        <span className="text-body-sm font-bold text-status-ok">LOW</span>
                                    </div>
                                </div>
                                <button className="w-full mt-4 bg-primary text-on-primary py-2 font-bold text-body-md rounded hover:bg-white transition-colors">
                                    View Deep Report
                                </button>
                            </div>
                        </div>

                        {/* Vendor Card 2 */}
                        <div className="bg-surface-container border border-graphite-border rounded-lg p-6 flex flex-col md:flex-row gap-6 hover:border-tertiary-fixed-dim transition-all duration-300 group">
                            <div className="w-full md:w-48 h-32 rounded bg-graphite-muted border border-graphite-border overflow-hidden shrink-0">
                                <img
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    alt="Titan Forge Systems"
                                    src="/assets/vendor-2.png"
                                />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="text-headline-md font-headline-md mb-1">Titan Forge Systems</h3>
                                        <div className="flex items-center gap-3">
                                            <span className="flex items-center gap-1 text-on-surface-variant text-body-sm">
                                                <span className="material-symbols-outlined text-sm">location_on</span> Pune, India
                                            </span>
                                            <span className="text-graphite-border">|</span>
                                            <span className="flex items-center gap-1 text-on-surface-variant text-body-sm">
                                                <span className="material-symbols-outlined text-sm">history</span> Legacy Partner
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-headline-lg font-headline-lg text-primary leading-none">82.1%</div>
                                        <div className="text-label-caps text-on-surface-variant">MATCH SCORE</div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    <div className="flex items-center gap-1 px-2 py-1 bg-tertiary-container/30 border border-tertiary-fixed-dim/40 rounded text-label-caps text-tertiary-fixed-dim">
                                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                                            auto_awesome
                                        </span>
                                        ISO 14001
                                    </div>
                                    <div className="flex items-center gap-1 px-2 py-1 bg-error-container/20 border border-status-critical/30 rounded text-label-caps text-status-critical">
                                        <span className="material-symbols-outlined text-xs">warning</span>
                                        LOGISTICS DELAY RISK
                                    </div>
                                    <div className="flex items-center gap-1 px-2 py-1 bg-graphite-muted border border-graphite-border rounded text-label-caps text-on-surface-variant">
                                        <span className="material-symbols-outlined text-xs">calendar_today</span>
                                        60D LEAD TIME
                                    </div>
                                </div>
                            </div>
                            <div className="w-full md:w-64 border-l border-graphite-border pl-0 md:pl-6 flex flex-col justify-between">
                                <div>
                                    <p className="text-label-caps text-on-surface-variant mb-2">RISK ASSESSMENT</p>
                                    <div className="flex items-center gap-2">
                                        <div className="h-1.5 flex-1 bg-graphite-muted rounded-full overflow-hidden">
                                            <div className="h-full bg-status-medium w-[65%]"></div>
                                        </div>
                                        <span className="text-body-sm font-bold text-status-medium">MEDIUM</span>
                                    </div>
                                </div>
                                <button className="w-full mt-4 bg-graphite-muted border border-graphite-border text-on-surface py-2 font-bold text-body-md rounded hover:bg-surface-container-high transition-colors">
                                    View Deep Report
                                </button>
                            </div>
                        </div>

                        {/* Vendor Card 3 */}
                        <div className="bg-surface-container border border-graphite-border rounded-lg p-6 flex flex-col md:flex-row gap-6 hover:border-tertiary-fixed-dim transition-all duration-300 group opacity-80">
                            <div className="w-full md:w-48 h-32 rounded bg-graphite-muted border border-graphite-border overflow-hidden shrink-0">
                                <img
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    alt="Apex Industrial Corp"
                                    src="/assets/vendor-3.png"
                                />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="text-headline-md font-headline-md mb-1">Apex Industrial Corp</h3>
                                        <div className="flex items-center gap-3">
                                            <span className="flex items-center gap-1 text-on-surface-variant text-body-sm">
                                                <span className="material-symbols-outlined text-sm">location_on</span> Bangalore, India
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-headline-lg font-headline-lg text-on-surface-variant opacity-50 leading-none">64.5%</div>
                                        <div className="text-label-caps text-on-surface-variant">MATCH SCORE</div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    <div className="flex items-center gap-1 px-2 py-1 bg-error-container/40 border border-status-critical rounded text-label-caps text-status-critical">
                                        <span className="material-symbols-outlined text-xs">error</span>
                                        CRITICAL: COMPLIANCE GAP
                                    </div>
                                    <div className="flex items-center gap-1 px-2 py-1 bg-graphite-muted border border-graphite-border rounded text-label-caps text-on-surface-variant">
                                        <span className="material-symbols-outlined text-xs">calendar_today</span>
                                        90D LEAD TIME
                                    </div>
                                </div>
                            </div>
                            <div className="w-full md:w-64 border-l border-graphite-border pl-0 md:pl-6 flex flex-col justify-between">
                                <div>
                                    <p className="text-label-caps text-on-surface-variant mb-2">RISK ASSESSMENT</p>
                                    <div className="flex items-center gap-2">
                                        <div className="h-1.5 flex-1 bg-graphite-muted rounded-full overflow-hidden">
                                            <div className="h-full bg-status-critical w-[35%]"></div>
                                        </div>
                                        <span className="text-body-sm font-bold text-status-critical">HIGH</span>
                                    </div>
                                </div>
                                <button className="w-full mt-4 bg-graphite-muted border border-graphite-border text-on-surface-variant/50 py-2 font-bold text-body-md rounded cursor-not-allowed">
                                    Report Restricted
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Footer Pagination/Status */}
                    <div className="mt-8 pt-6 border-t border-graphite-border flex justify-between items-center">
                        <p className="text-body-sm text-on-surface-variant">Showing 3 of 124 eligible industrial vendors</p>
                        <div className="flex gap-2">
                            <button className="p-2 border border-graphite-border rounded hover:bg-surface-container-high material-symbols-outlined text-sm">
                                chevron_left
                            </button>
                            <button className="px-3 py-1 bg-primary text-on-primary rounded text-body-sm font-bold">1</button>
                            <button className="px-3 py-1 border border-graphite-border text-on-surface rounded text-body-sm hover:bg-surface-container-high">2</button>
                            <button className="px-3 py-1 border border-graphite-border text-on-surface rounded text-body-sm hover:bg-surface-container-high">3</button>
                            <button className="p-2 border border-graphite-border rounded hover:bg-surface-container-high material-symbols-outlined text-sm">
                                chevron_right
                            </button>
                        </div>
                    </div>
                </div>
            {/* FAB Contextual */}
            <button className="fixed bottom-8 right-8 w-14 h-14 bg-tertiary-fixed-dim text-on-tertiary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group z-30 ai-glow">
                <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">chat_spark</span>
                <div className="absolute right-16 bg-surface-container-high border border-tertiary-fixed-dim px-4 py-2 rounded-lg text-label-caps whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    ASK VENDOR ANALYST
                </div>
            </button>
        </div>
    );
};

export default VendorDiscovery;
