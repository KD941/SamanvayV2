


/**
 * Machine Catalog
 *
 * Translated from Stitch project 727538597813770105
 * Screen: Machine Catalog (391595635a8e498abfd75babbb87cc58)
 */



function MachineCard1() {
  return (
    <div className="bg-graphite-muted border border-graphite-border group hover:border-tertiary-fixed-dim/50 hover:shadow-2xl hover:shadow-tertiary/5 transition-all flex flex-col h-full overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          alt="Machine 1"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD58mbqnpSfkG7jGlAvlICP_BmquRK_0o3dOlWlZsPt447VP40rjDYH9cM6gHKOFECM9G4573-MlV6s_BPRGOjjJxFN0lvT5gIUhyro2egEq4i10J_XIduH5pqrsjYZzTjqVa9ZCTQviAHnDwjTN4rZT_1pJTmWw2lrHgxXsewnWx7gbe69oF_rCeFSElGRViN569-bqLcw-5eJp-8FM5V8pBBZAcI0UpSnJU6C87ix8oeb5yeSqEE"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-surface-dim/90 border border-graphite-border px-2 py-1 text-label-caps font-label-caps text-on-surface w-max">MCH-9204</span>
          <span className="bg-status-ok/20 border border-status-ok/30 px-2 py-1 text-label-caps font-label-caps text-status-ok flex items-center gap-1 w-max">
            <span className="w-1.5 h-1.5 rounded-full bg-status-ok"></span> AVAILABLE
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-muted via-transparent to-transparent opacity-60"></div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-headline-md font-headline-md text-on-surface">Vortex-7 Precision Mill</h3>
            <p className="text-body-sm text-on-surface-variant">Industrial Grade 5-Axis Milling Center</p>
          </div>
          <div className="text-right">
            <p className="text-label-caps font-label-caps text-on-surface-variant mb-1">REASONING</p>
            <div className="flex items-center gap-1 text-tertiary">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span className="text-mono-data font-mono-data">94% MATCH</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-surface-container-low p-2 border-l border-tertiary/40">
            <p className="text-label-caps font-label-caps text-on-surface-variant text-[10px]">TOLERANCE</p>
            <p className="text-mono-data font-mono-data text-on-surface">±0.001 mm</p>
          </div>
          <div className="bg-surface-container-low p-2 border-l border-tertiary/40">
            <p className="text-label-caps font-label-caps text-on-surface-variant text-[10px]">THROUGHPUT</p>
            <p className="text-mono-data font-mono-data text-on-surface">18,000 RPM</p>
          </div>
        </div>
        
        {/* Pricing Widget */}
        <div className="mt-auto pt-6 border-t border-graphite-border">
          <div className="flex justify-between items-end mb-4">
            <p className="text-label-caps font-label-caps text-on-surface-variant">DYNAMIC PRICING BAND</p>
            <div className="text-right">
              <span className="text-body-sm text-on-surface-variant">TARGET:</span>
              <span className="text-headline-md font-headline-md text-tertiary-fixed-dim ml-2">$42,500</span>
            </div>
          </div>
          <div className="relative h-8 flex items-center">
            <div className="absolute w-full h-1 bg-surface-container-highest rounded"></div>
            <div className="absolute left-1/4 right-1/4 h-1 bg-tertiary-fixed-dim/40"></div>
            <div className="absolute left-[50%] -translate-x-1/2 w-4 h-4 bg-tertiary border-2 border-surface-dim rounded-sm shadow-lg shadow-tertiary/20"></div>
            <div className="w-full flex justify-between text-[9px] font-mono-data text-on-surface-variant mt-8">
              <span>MIN $38k</span>
              <span className="text-tertiary">OPTIMAL</span>
              <span>MAX $48k</span>
            </div>
          </div>
          <button className="w-full mt-10 bg-secondary-container text-white py-3 font-label-caps text-label-caps hover:bg-secondary transition-all active:scale-[0.98] duration-150 flex items-center justify-center gap-2 group">
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">bolt</span>
            ACCEPT TARGET PRICE
          </button>
        </div>
      </div>
    </div>
  );
}

function MachineCard2() {
  return (
    <div className="bg-graphite-muted border border-graphite-border group hover:border-tertiary-fixed-dim/50 hover:shadow-2xl hover:shadow-tertiary/5 transition-all flex flex-col h-full overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          alt="Machine 2"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTenVgdygrAUOXKpgeADaL2ZhpW3a9WZNNlBfZDri1LgMZk8NysHlsxC_fLzx30qHSGwgOfohDmT8hlrPAFc4RoMdqBPE8A7pHr1azU0Xae_1ZQbASIPjSWicdnldoYdYaxzoRSFXslQLiS6LP0kMuiv3_N68o5H9grsr3B4_x2X5OtfSAf_n34AOy0fAddAxbdnjBWiVXcEebrUbFEnYZs_sisnLTAdztD0V-k9of1IR4Uh1jN6Q"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-surface-dim/90 border border-graphite-border px-2 py-1 text-label-caps font-label-caps text-on-surface w-max">RBT-1100</span>
          <span className="bg-status-high/20 border border-status-high/30 px-2 py-1 text-label-caps font-label-caps text-status-high flex items-center gap-1 w-max">
            <span className="w-1.5 h-1.5 rounded-full bg-status-high"></span> ON TENDER
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-muted via-transparent to-transparent opacity-60"></div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-headline-md font-headline-md text-on-surface">Titan-X Assembly Arm</h3>
            <p className="text-body-sm text-on-surface-variant">Heavy-Lift Autonomous Robotics System</p>
          </div>
          <div className="text-right">
            <p className="text-label-caps font-label-caps text-on-surface-variant mb-1">REASONING</p>
            <div className="flex items-center gap-1 text-status-high">
              <span className="material-symbols-outlined text-sm">priority_high</span>
              <span className="text-mono-data font-mono-data">HIGH DEMAND</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-surface-container-low p-2 border-l border-status-high/40">
            <p className="text-label-caps font-label-caps text-on-surface-variant text-[10px]">PAYLOAD</p>
            <p className="text-mono-data font-mono-data text-on-surface">1,200 KG</p>
          </div>
          <div className="bg-surface-container-low p-2 border-l border-status-high/40">
            <p className="text-label-caps font-label-caps text-on-surface-variant text-[10px]">REACH</p>
            <p className="text-mono-data font-mono-data text-on-surface">3.2 METERS</p>
          </div>
        </div>
        
        {/* Pricing Widget */}
        <div className="mt-auto pt-6 border-t border-graphite-border">
          <div className="flex justify-between items-end mb-4">
            <p className="text-label-caps font-label-caps text-on-surface-variant">DYNAMIC PRICING BAND</p>
            <div className="text-right">
              <span className="text-body-sm text-on-surface-variant">TARGET:</span>
              <span className="text-headline-md font-headline-md text-tertiary-fixed-dim ml-2">$128,000</span>
            </div>
          </div>
          <div className="relative h-8 flex items-center">
            <div className="absolute w-full h-1 bg-surface-container-highest rounded"></div>
            <div className="absolute left-1/3 right-1/4 h-1 bg-status-high/40"></div>
            <div className="absolute left-[65%] -translate-x-1/2 w-4 h-4 bg-status-high border-2 border-surface-dim rounded-sm shadow-lg shadow-status-high/20"></div>
            <div className="w-full flex justify-between text-[9px] font-mono-data text-on-surface-variant mt-8">
              <span>MIN $115k</span>
              <span className="text-status-high">MARKET PEAK</span>
              <span>MAX $142k</span>
            </div>
          </div>
          <button className="w-full mt-10 bg-secondary-container text-white py-3 font-label-caps text-label-caps hover:bg-secondary transition-all active:scale-[0.98] duration-150 flex items-center justify-center gap-2 group">
            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">bolt</span>
            ACCEPT TARGET PRICE
          </button>
        </div>
      </div>
    </div>
  );
}

function MachineCard3() {
  return (
    <div className="bg-graphite-muted border border-graphite-border group hover:border-tertiary-fixed-dim/50 hover:shadow-2xl hover:shadow-tertiary/5 transition-all flex flex-col h-full overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          alt="Machine 3"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPg2bJI_QDzcWcisHXQitelOVt3rvFUiKP-YosGQYnD1pRvGGNkawGzXqBgDORQ1dvCzYwq-mNIMDLxZmihVvh2AGCR0ehq6FHobxufjjoWkDQ8Kci7ereRSrT5dnMKhkm3sh4XpliJr-AS2S0Yhtw2JbwQWtlmNYj23VoQZY7eVnYTz1-XvGIstYou3jIKh95kYuvwcqI4uyK5nLun1JDmulsBBWaEtVOorDSz9x8w1vHzRPfCiE"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-surface-dim/90 border border-graphite-border px-2 py-1 text-label-caps font-label-caps text-on-surface w-max">LSR-440</span>
          <span className="bg-status-low/20 border border-status-low/30 px-2 py-1 text-label-caps font-label-caps text-status-low flex items-center gap-1 w-max">
            <span className="w-1.5 h-1.5 rounded-full bg-status-low"></span> MAINTENANCE
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-muted via-transparent to-transparent opacity-60"></div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-headline-md font-headline-md text-on-surface">OptiCut Fiber Laser</h3>
            <p className="text-body-sm text-on-surface-variant">12kW Ultra-Speed Fiber Laser Cutter</p>
          </div>
          <div className="text-right">
            <p className="text-label-caps font-label-caps text-on-surface-variant mb-1">REASONING</p>
            <div className="flex items-center gap-1 text-tertiary">
              <span className="material-symbols-outlined text-sm">verified</span>
              <span className="text-mono-data font-mono-data">CERTIFIED</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-surface-container-low p-2 border-l border-tertiary/40">
            <p className="text-label-caps font-label-caps text-on-surface-variant text-[10px]">LASER SOURCE</p>
            <p className="text-mono-data font-mono-data text-on-surface">IPG Photonics</p>
          </div>
          <div className="bg-surface-container-low p-2 border-l border-tertiary/40">
            <p className="text-label-caps font-label-caps text-on-surface-variant text-[10px]">CUT AREA</p>
            <p className="text-mono-data font-mono-data text-on-surface">3000 x 1500 mm</p>
          </div>
        </div>
        
        {/* Pricing Widget */}
        <div className="mt-auto pt-6 border-t border-graphite-border opacity-50 pointer-events-none">
          <div className="flex justify-between items-end mb-4">
            <p className="text-label-caps font-label-caps text-on-surface-variant">DYNAMIC PRICING BAND</p>
            <div className="text-right">
              <span className="text-body-sm text-on-surface-variant">TARGET:</span>
              <span className="text-headline-md font-headline-md text-tertiary-fixed-dim ml-2">$89,200</span>
            </div>
          </div>
          <div className="relative h-8 flex items-center">
            <div className="absolute w-full h-1 bg-surface-container-highest rounded"></div>
            <div className="absolute left-1/4 right-1/4 h-1 bg-tertiary-fixed-dim/40"></div>
            <div className="absolute left-[40%] -translate-x-1/2 w-4 h-4 bg-tertiary border-2 border-surface-dim rounded-sm shadow-lg shadow-tertiary/20"></div>
            <div className="w-full flex justify-between text-[9px] font-mono-data text-on-surface-variant mt-8">
              <span>MIN $82k</span>
              <span className="text-tertiary">UNDERVALUED</span>
              <span>MAX $95k</span>
            </div>
          </div>
          <button className="w-full mt-10 bg-graphite-border text-on-surface-variant py-3 font-label-caps text-label-caps flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">lock</span>
            UNDER MAINTENANCE
          </button>
        </div>
      </div>
    </div>
  );
}

function AIReasoning() {
  return (
    <div className="mt-12 bg-surface-container-low border border-graphite-border p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-tertiary"></div>
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-tertiary">psychology</span>
            <h4 className="text-headline-md font-headline-md text-on-surface">Market Intelligence Report</h4>
          </div>
          <p className="text-body-md text-on-surface-variant mb-6">
            Our predictive models indicate a <span className="text-tertiary font-bold">12.4% increase</span> in regional demand for CNC milling equipment over the next 60 days. Current target pricing is optimized for maximum turnover based on historical bid velocity data.
          </p>
          <div className="flex gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-label-caps text-on-surface-variant">CONFIDENCE SCORE</span>
              <span className="text-mono-data font-mono-data text-tertiary text-lg">89.2%</span>
            </div>
            <div className="w-[1px] bg-graphite-border h-full mx-2"></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-label-caps text-on-surface-variant">DATA SOURCES</span>
              <span className="text-mono-data font-mono-data text-on-surface text-lg">1,402 Transactions</span>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-72 bg-surface-container-high border border-graphite-border p-4 rounded relative">
          <div className="absolute inset-0 bg-tertiary/5 animate-pulse pointer-events-none"></div>
          <h5 className="text-label-caps font-label-caps text-tertiary mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-xs">auto_fix_high</span>
            RECOMMENDED ACTION
          </h5>
          <p className="text-body-sm text-on-surface mb-4 leading-relaxed">
            Increase target price for <span className="font-bold">MCH-9204</span> by 2.4% before Monday to align with forecasted semiconductor plant expansion bids.
          </p>
          <button className="w-full py-2 border border-tertiary text-tertiary text-label-caps font-label-caps hover:bg-tertiary hover:text-on-tertiary transition-colors active:scale-[0.98]">
            APPLY ADJUSTMENT
          </button>
        </div>
      </div>
    </div>
  );
}

function BottomStats() {
  return (
    <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-surface-container-lowest border border-graphite-border p-4">
        <p className="text-label-caps font-label-caps text-on-surface-variant">TOTAL VALUE</p>
        <p className="text-headline-md font-headline-md text-on-surface mt-1">$4.2M</p>
      </div>
      <div className="bg-surface-container-lowest border border-graphite-border p-4">
        <p className="text-label-caps font-label-caps text-on-surface-variant">ACTIVE BIDS</p>
        <p className="text-headline-md font-headline-md text-status-high mt-1">24</p>
      </div>
      <div className="bg-surface-container-lowest border border-graphite-border p-4">
        <p className="text-label-caps font-label-caps text-on-surface-variant">AVG. MARGIN</p>
        <p className="text-headline-md font-headline-md text-status-ok mt-1">18.4%</p>
      </div>
      <div className="bg-surface-container-lowest border border-graphite-border p-4">
        <p className="text-label-caps font-label-caps text-on-surface-variant">SYSTEM STATUS</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="w-2 h-2 rounded-full bg-status-ok animate-ping"></span>
          <p className="text-headline-md font-headline-md text-on-surface">NOMINAL</p>
        </div>
      </div>
    </div>
  );
}

export default function MachineCatalog() {
  return (
    <div className="p-margin-desktop max-w-container-max mx-auto h-full">
      {/* Page Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-label-caps font-label-caps text-tertiary border border-tertiary/30 px-2 py-0.5 rounded">V-CATALOG 2024</span>
            <div className="flex items-center gap-1 bg-tertiary/10 px-2 py-0.5 rounded border border-tertiary/20">
              <span className="material-symbols-outlined text-[14px] text-tertiary">auto_awesome</span>
              <span className="text-[10px] font-bold text-tertiary">AI INSIGHTS ACTIVE</span>
            </div>
          </div>
          <h2 className="text-headline-lg font-headline-lg text-on-surface">Machine Catalog</h2>
          <p className="text-body-md text-on-surface-variant max-w-2xl">
            Manage inventory listings, monitor market target pricing, and finalize procurement requests from high-priority buyers.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-graphite-muted border border-graphite-border px-4 py-2 hover:bg-surface-container-high transition-colors active:scale-[0.98]">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            <span className="text-label-caps font-label-caps">Filters</span>
          </button>
          <button className="flex items-center gap-2 bg-secondary-container text-on-secondary hover:bg-secondary transition-colors px-4 py-2 active:scale-[0.98]">
            <span className="material-symbols-outlined text-sm">add</span>
            <span className="text-label-caps font-label-caps text-white">Add Equipment</span>
          </button>
        </div>
      </div>
      
      {/* Machine Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
        <MachineCard1 />
        <MachineCard2 />
        <MachineCard3 />
      </div>
      
      {/* AI Reasoning Sidebar / Contextual Overlay */}
      <AIReasoning />
      
      {/* Bottom Stats / Quick Monitor */}
      <BottomStats />
    </div>
  );
}
