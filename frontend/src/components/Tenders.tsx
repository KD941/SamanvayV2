

/**
 * Digital Tenders & AI Evaluation
 *
 * Translated from Stitch project 727538597813770105
 * Screen: Digital Tenders & AI Evaluation (dd176db251714f808aa1348b8fa957d1)
 */



function RfqList() {
  return (
    <section className="lg:w-1/3 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-headline-md font-headline-md text-on-surface">Digital Tenders</h2>
        <button className="bg-status-high text-on-primary-fixed px-4 py-2 text-label-caps font-bold hover:brightness-110 transition-all flex items-center gap-2 active:scale-95">
          <span className="material-symbols-outlined text-sm">add</span>
          NEW RFQ
        </button>
      </div>

      {/* Tenders List */}
      <div className="space-y-3">
        {/* Active Tender Card */}
        <div className="bg-primary-container border-l-4 border-tertiary p-4 cursor-pointer hover:bg-surface-container-high transition-colors active:scale-[0.98]">
          <div className="flex justify-between items-start mb-2">
            <span className="bg-status-ok/20 text-status-ok border border-status-ok/30 px-2 py-0.5 text-label-caps">PUBLISHED</span>
            <span className="text-mono-data text-on-surface-variant">ID: RFQ-2024-089</span>
          </div>
          <h3 className="text-body-lg font-bold mb-1">HVAC Maintenance Subsystem</h3>
          <p className="text-body-sm text-on-surface-variant mb-3">Facility expansion phase 2, mechanical engineering requirements.</p>
          <div className="flex justify-between items-center text-mono-data">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">description</span> 12 Bids
            </span>
            <span className="text-tertiary font-bold">Expires in 4d</span>
          </div>
        </div>

        {/* Closed Tender Card */}
        <div className="bg-graphite-muted border-l-4 border-graphite-border p-4 cursor-pointer hover:bg-surface-container-high transition-colors opacity-80 active:scale-[0.98]">
          <div className="flex justify-between items-start mb-2">
            <span className="bg-surface-variant text-on-surface-variant border border-graphite-border px-2 py-0.5 text-label-caps">CLOSED</span>
            <span className="text-mono-data text-on-surface-variant">ID: RFQ-2024-072</span>
          </div>
          <h3 className="text-body-lg font-bold mb-1">Raw Steel Ingot Supply</h3>
          <p className="text-body-sm text-on-surface-variant mb-3">Quarterly procurement for heavy machinery chassis production.</p>
          <div className="flex justify-between items-center text-mono-data">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">description</span> 8 Bids
            </span>
            <span className="text-on-surface-variant">Completed Jul 12</span>
          </div>
        </div>

        {/* Draft Tender Card */}
        <div className="bg-graphite-muted border-l-4 border-status-medium p-4 cursor-pointer hover:bg-surface-container-high transition-colors active:scale-[0.98]">
          <div className="flex justify-between items-start mb-2">
            <span className="bg-status-medium/20 text-status-medium border border-status-medium/30 px-2 py-0.5 text-label-caps">DRAFT</span>
            <span className="text-mono-data text-on-surface-variant">ID: RFQ-2024-091</span>
          </div>
          <h3 className="text-body-lg font-bold mb-1">Autonomous Sensor Array</h3>
          <p className="text-body-sm text-on-surface-variant mb-3">Industrial IoT integration for Line 4 monitoring system.</p>
          <div className="flex justify-between items-center text-mono-data">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">edit</span> Resume
            </span>
            <span className="text-on-surface-variant italic">Last edited 2h ago</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailHeader() {
  return (
    <div className="bg-surface-container p-6 border border-graphite-border relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-label-caps bg-primary-container text-primary border border-primary px-3 py-1">TENDER DETAIL</span>
          <span className="text-mono-data text-on-surface-variant">CREATED BY: ALAN TURING • JUN 15, 2024</span>
        </div>
        <h2 className="text-headline-lg font-headline-lg mb-2">HVAC Maintenance Subsystem</h2>
        <div className="flex gap-8">
          <div>
            <p className="text-label-caps text-on-surface-variant mb-1">TOTAL BIDS</p>
            <p className="text-headline-md font-bold">12 <span className="text-body-sm font-normal text-status-ok">+3 since yesterday</span></p>
          </div>
          <div className="w-px h-10 bg-graphite-border"></div>
          <div>
            <p className="text-label-caps text-on-surface-variant mb-1">EST. BUDGET</p>
            <p className="text-headline-md font-bold">$1.2M - $1.4M</p>
          </div>
          <div className="w-px h-10 bg-graphite-border"></div>
          <div>
            <p className="text-label-caps text-on-surface-variant mb-1">CONFIDENCE</p>
            <p className="text-headline-md font-bold text-tertiary">94.2%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AIRecommendedWinner() {
  return (
    <div className="bg-surface-container-highest border-l-4 border-tertiary p-6 ai-glow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          <span className="text-label-caps font-bold text-tertiary">AI RECOMMENDED WINNER</span>
        </div>
        <span className="bg-tertiary/10 text-tertiary text-mono-data px-2 py-1 rounded">MATCH SCORE: 92/100</span>
      </div>
      <div className="flex gap-6 mb-6">
        <div className="w-24 h-24 bg-graphite-muted flex items-center justify-center border border-tertiary/30">
          <img
            className="w-16 h-16 object-contain"
            alt="NexGen Logo"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5Y3iPEAZtT7Rq8aPPmFkcUioVhCUsVNiyOKqB1l5wkfEjQFaANgRWGdmrfh1ScNbKGBTC1i2JTnm2m419CwuYJVFcSZ54K10IrpDnbUtkQ0d4tSskafDIhLitWYlHN3PqlFgw_WKCOXtt0JUd_k8FHxXOUVhfGBVbZrX_9CclciWOsNpMOgBa9pqV3xvo54ubSST-KzS6wQIFhItNmb49v2AX5X3YZgROpjYc2f6Cm2Uvg01bVpU"
          />
        </div>
        <div>
          <h3 className="text-headline-md font-bold">NexGen Thermal Systems</h3>
          <p className="text-body-md text-on-surface-variant mb-2">
            Quote: <span className="text-on-surface font-bold">$1,284,000.00</span>
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-status-ok/10 text-status-ok text-[10px] px-2 py-0.5 border border-status-ok/20">PREMIUM WARRANTY</span>
            <span className="bg-status-ok/10 text-status-ok text-[10px] px-2 py-0.5 border border-status-ok/20">ISO 9001 VERIFIED</span>
          </div>
        </div>
      </div>
      
      {/* Radar Chart Representation */}
      <div className="relative h-48 w-full flex items-center justify-center bg-black/20 mb-6">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="w-32 h-32 border border-on-surface-variant rounded-full"></div>
          <div className="absolute w-16 h-16 border border-on-surface-variant rounded-full"></div>
        </div>
        {/* Radar Polygon */}
        <svg className="w-40 h-40 overflow-visible" viewBox="0 0 100 100">
          <polygon fill="none" points="50,10 90,40 80,85 20,85 10,40" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"></polygon>
          {/* NexGen Score */}
          <polygon fill="rgba(46, 222, 238, 0.2)" points="50,15 85,45 75,80 30,75 15,35" stroke="#2edaee" strokeWidth="2"></polygon>
          {/* Captions */}
          <text className="text-[6px] font-bold" fill="#c5c6ca" textAnchor="middle" x="50" y="5">PRICE</text>
          <text className="text-[6px] font-bold" fill="#c5c6ca" textAnchor="start" x="95" y="40">RELIABILITY</text>
          <text className="text-[6px] font-bold" fill="#c5c6ca" textAnchor="middle" x="80" y="95">WARRANTY</text>
          <text className="text-[6px] font-bold" fill="#c5c6ca" textAnchor="middle" x="20" y="95">DELIVERY</text>
          <text className="text-[6px] font-bold" fill="#c5c6ca" textAnchor="end" x="5" y="40">COMPLIANCE</text>
        </svg>
      </div>
      
      <div className="flex items-center gap-2 p-3 bg-status-medium/10 border border-status-medium/30">
        <span className="material-symbols-outlined text-status-medium">warning</span>
        <div className="text-body-sm">
          <p className="font-bold text-status-medium uppercase text-[10px]">Requires Human Review</p>
          <p className="text-on-surface-variant text-[11px]">Runner-up (Apex Mech) is within 2.4% score variance. Verify delivery timeline.</p>
        </div>
      </div>
    </div>
  );
}

function ComparisonTable() {
  const bids = [
    { name: "NexGen Thermal", subtitle: "Tier 1 Partner", val: "$1.28M", score: 92, scoreColor: "bg-tertiary" },
    { name: "Apex Mechanical", subtitle: "Existing Vendor", val: "$1.21M", score: 89, scoreColor: "bg-primary" },
    { name: "Borealis HVAC", subtitle: "New Entity", val: "$1.45M", score: 74, scoreColor: "bg-primary" },
    { name: "Precision Cooling", subtitle: "Tier 2 Partner", val: "$1.15M", score: 42, scoreColor: "bg-status-critical", textClass: "text-status-critical" }
  ];

  return (
    <div className="bg-surface-container border border-graphite-border flex flex-col">
      <div className="p-4 border-b border-graphite-border flex justify-between items-center">
        <h3 className="text-label-caps font-bold">COMPETITIVE BID LOG</h3>
        <button className="text-tertiary text-label-caps hover:underline">Full Report</button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-left">
          <thead className="bg-graphite-muted sticky top-0">
            <tr>
              <th className="p-4 text-label-caps text-on-surface-variant font-normal">VENDOR</th>
              <th className="p-4 text-label-caps text-on-surface-variant font-normal">BID VALUE</th>
              <th className="p-4 text-label-caps text-on-surface-variant font-normal">AI SCORE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-graphite-border">
            {bids.map((bid, i) => (
              <tr key={i} className="hover:bg-surface-container-high cursor-pointer transition-colors active:scale-[0.99]">
                <td className="p-4">
                  <p className="font-bold text-body-md">{bid.name}</p>
                  <p className="text-[10px] text-on-surface-variant uppercase">{bid.subtitle}</p>
                </td>
                <td className="p-4 font-mono-data text-body-md">{bid.val}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-graphite-muted rounded-full overflow-hidden">
                      <div className={`h-1 ${bid.scoreColor} rounded-full`} style={{ width: `${bid.score}%` }}></div>
                    </div>
                    <span className={`text-mono-data ${bid.textClass || ""}`}>{bid.score}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 bg-graphite-muted text-center">
        <button className="text-label-caps font-bold hover:text-primary transition-colors">Load 8 more bids</button>
      </div>
    </div>
  );
}

function TechnicalSpecs() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-surface-container p-6 border border-graphite-border">
        <h3 className="text-label-caps font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">account_tree</span>
          RFQ MILESTONES
        </h3>
        <div className="relative pl-8 border-l border-graphite-border space-y-6">
          <div className="relative">
            <div className="absolute -left-[37px] top-0 w-4 h-4 rounded-full bg-status-ok border-4 border-background"></div>
            <p className="text-label-caps text-status-ok font-bold">COMPLETED - JUN 12</p>
            <p className="text-body-md font-bold">Requirements Finalized</p>
            <p className="text-body-sm text-on-surface-variant">Engineering sign-off on 45 technical line items.</p>
          </div>
          <div className="relative">
            <div className="absolute -left-[37px] top-0 w-4 h-4 rounded-full bg-status-ok border-4 border-background shadow-[0_0_8px_rgba(74,222,128,0.5)]"></div>
            <p className="text-label-caps text-status-ok font-bold">COMPLETED - JUN 15</p>
            <p className="text-body-md font-bold">Tender Published</p>
            <p className="text-body-sm text-on-surface-variant">Global broadcast to certified vendor pool.</p>
          </div>
          <div className="relative">
            <div className="absolute -left-[37px] top-0 w-4 h-4 rounded-full bg-tertiary border-4 border-background animate-pulse"></div>
            <p className="text-label-caps text-tertiary font-bold">IN PROGRESS</p>
            <p className="text-body-md font-bold">Bid Evaluation Phase</p>
            <p className="text-body-sm text-on-surface-variant">AI Engine analyzing compliance and reliability metrics.</p>
          </div>
          <div className="relative opacity-30">
            <div className="absolute -left-[37px] top-0 w-4 h-4 rounded-full bg-graphite-border border-4 border-background"></div>
            <p className="text-label-caps text-on-surface-variant font-bold">SCHEDULED - JUL 05</p>
            <p className="text-body-md font-bold">Award &amp; Contract Signing</p>
          </div>
        </div>
      </div>
      
      <div className="bg-surface-container p-6 border border-graphite-border flex flex-col">
        <h3 className="text-label-caps font-bold mb-4">CRITICAL DOCS</h3>
        <div className="space-y-2">
          {[
            { icon: "picture_as_pdf", color: "text-status-high", title: "Technical_Specs_V4.pdf" },
            { icon: "table_chart", color: "text-status-low", title: "Pricing_Matrix_Template.xlsx" },
            { icon: "inventory", color: "text-primary", title: "Site_Visit_Guidelines.docx" },
          ].map((doc, i) => (
            <div key={i} className="p-3 bg-graphite-muted flex items-center justify-between hover:bg-surface-container-high transition-all group cursor-pointer border border-transparent hover:border-graphite-border">
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined ${doc.color}`}>{doc.icon}</span>
                <span className="text-body-sm font-bold truncate max-w-[140px]">{doc.title}</span>
              </div>
              <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">download</span>
            </div>
          ))}
        </div>
        <button className="mt-auto w-full py-3 border border-dashed border-graphite-border text-on-surface-variant text-label-caps hover:bg-surface-container-high transition-all active:scale-[0.98]">
          + ADD DOCUMENT
        </button>
      </div>
    </div>
  );
}

export default function Tenders() {
  return (
    <div className="p-8 h-[calc(100vh-64px)] overflow-y-auto custom-scrollbar">
      <div className="flex flex-col lg:flex-row gap-8 max-w-[1600px] mx-auto">
        {/* Left Side: RFQ List View */}
        <RfqList />
        
        {/* Right Side: Detail View & AI Decision Engine */}
        <section className="flex-1 flex flex-col gap-6">
          <DetailHeader />
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <AIRecommendedWinner />
            <ComparisonTable />
          </div>
          
          <TechnicalSpecs />
        </section>
      </div>
      
      {/* Contextual FAB */}
      <button className="fixed bottom-8 right-8 bg-tertiary text-on-tertiary w-14 h-14 rounded-full shadow-[0_0_15px_rgba(46,218,238,0.3)] flex items-center justify-center hover:scale-105 transition-transform z-30 group">
        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
        <span className="absolute right-16 bg-surface-container-highest text-on-surface px-3 py-1 rounded text-label-caps opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
          AI COPILOT
        </span>
      </button>
    </div>
  );
}
