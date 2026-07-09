import { useEffect, useState } from "react";

/**
 * Samanvay — Predictive Maintenance Dashboard
 *
 * Translated from Stitch project 727538597813770105
 * Screen: Predictive Maintenance Dashboard (e481f0c8a90e488ab4795e627463a532)
 *
 * Design tokens are loaded via the Tailwind CDN config in index.html.
 * Required in index.html <head>:
 *  - Tailwind CDN + tailwind.config with design tokens
 *  - Geist + Inter fonts (Google Fonts)
 *  - Material Symbols Outlined (Google Fonts)
 */

// ─── Types ────────────────────────────────────────────────────────────────────

type Severity = "Critical" | "Warning" | "Healthy" | "Optimal";

interface MachineItem {
  id: string;
  name: string;
  issue: string;
  severity: Severity;
  confidence: number | null; // null = "Optimal" display
  borderColor: string;
  badgeClass: string;
  confColor: string;
  barColor: string;
}

interface LogRow {
  timestamp: string;
  sourceId: string;
  eventType: string;
  severity: "Critical" | "Warning" | "Optimal";
  confidence: string;
}

interface PartItem {
  name: string;
  sub: string;
  checked: boolean;
  subColor?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const MACHINES: MachineItem[] = [
  {
    id: "CNC-702",
    name: "CNC-702 Mill",
    issue: "Spindle Bearing Wear",
    severity: "Critical",
    confidence: 94,
    borderColor: "border-status-critical",
    badgeClass: "bg-status-critical/10 text-status-critical",
    confColor: "text-status-critical",
    barColor: "bg-status-critical",
  },
  {
    id: "ROB-A4",
    name: "ROB-A4 Arm",
    issue: "Joint 3 Hydraulic Pressure",
    severity: "Warning",
    confidence: 78,
    borderColor: "border-status-high",
    badgeClass: "bg-status-high/10 text-status-high",
    confColor: "text-status-high",
    barColor: "bg-status-high",
  },
  {
    id: "LSR-99",
    name: "LSR-99 Cutter",
    issue: "Normal Thermal Load",
    severity: "Healthy",
    confidence: null,
    borderColor: "border-status-ok",
    badgeClass: "bg-status-ok/10 text-status-ok",
    confColor: "text-status-ok",
    barColor: "bg-status-ok",
  },
  {
    id: "PLT-200",
    name: "PLT-200 Pack",
    issue: "Conveyor Alignment",
    severity: "Healthy",
    confidence: null,
    borderColor: "border-status-ok",
    badgeClass: "bg-status-ok/10 text-status-ok",
    confColor: "text-status-ok",
    barColor: "bg-status-ok",
  },
];

const LOG_ROWS: LogRow[] = [
  {
    timestamp: "2023-11-24 14:22:01",
    sourceId: "MCH-1001 • CNC-702",
    eventType: "Acoustic Anomaly Detected",
    severity: "Critical",
    confidence: "94.2%",
  },
  {
    timestamp: "2023-11-24 13:45:10",
    sourceId: "ROB-A4 • ARM-02",
    eventType: "Hydraulic Fluctuation",
    severity: "Warning",
    confidence: "78.1%",
  },
  {
    timestamp: "2023-11-24 12:10:55",
    sourceId: "LSR-99 • CUT-09",
    eventType: "Baseline Calibration Check",
    severity: "Optimal",
    confidence: "99.8%",
  },
];

const PARTS: PartItem[] = [
  {
    name: "Spindle Bearing (SKF-4402)",
    sub: "In Stock: Aisle 12-B",
    checked: true,
  },
  {
    name: "Synthetic Lubricant (G-Grade)",
    sub: "Low Stock: Ordering Required",
    checked: false,
    subColor: "text-status-high",
  },
  {
    name: "O-Ring Seal Kit (32mm)",
    sub: "In Stock: Warehouse Gamma",
    checked: true,
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SideNav({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (tab: string) => void }) {
  const navItems = [
    { icon: "dashboard", label: "Dashboard" },
    { icon: "inventory_2", label: "Catalog" },
    { icon: "gavel", label: "Tenders" },
    { icon: "factory", label: "Vendors" },
    { icon: "engineering", label: "Maintenance" },
  ];

  return (
    <aside className="bg-surface-container-low dark:bg-surface-dim h-screen w-60 fixed left-0 top-0 border-r border-graphite-border flex flex-col py-6 z-20">
      {/* Branding */}
      <div className="px-6 mb-8">
        <h1 className="text-headline-md font-headline-md font-bold text-on-surface">
          Industrial Intelligence
        </h1>
        <p className="text-label-caps text-on-surface-variant tracking-wider">
          Lifecycle Manager
        </p>
      </div>

      {/* Nav links */}
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map(({ icon, label }) => {
          const active = activeTab === label;
          return (
            <a
              key={label}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(label);
              }}
              className={
                active
                  ? "flex items-center gap-3 px-3 py-2.5 bg-primary-container text-primary font-bold border-r-2 border-tertiary-fixed-dim transition-all duration-150 active:scale-[0.98]"
                  : "flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
              }
            >
              <span className="material-symbols-outlined">{icon}</span>
              <span className="text-body-md font-body-md">{label}</span>
            </a>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 pt-6 border-t border-graphite-border mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-graphite-muted flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface-variant">
              settings
            </span>
          </div>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-graphite-border">
            <img
              className="w-full h-full object-cover"
              alt="Field engineer profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU9ZgyGqpyLLEEotu5K9rYW7M-jdpsN8w4LBNoPUESH1f36JprRGShU5UOUzBzYqLluKLYtMf2oRuxbXkYmNA_OLGXsDH2RrN5vpy_PuJAxb0Ks3dZmhhEBjXgrJcWe4O50FGzMObdCRV6d6EDrE8ioSBebvIev-u7L7mnBCTvqlvddbL8KfMnam7tcxcvNmJRxYiMfqUJUee9B5tFHUzp52Si_CApPhSqXDezh7WIBLxhHFf8ack"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}

function TopNav() {
  return (
    <header className="h-16 fixed top-0 right-0 left-60 z-10 bg-surface dark:bg-surface-container-lowest border-b border-graphite-border flex justify-between items-center px-margin-desktop">
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            className="bg-surface-container-low border-none rounded py-1.5 pl-10 pr-4 w-64 text-body-sm focus:ring-1 focus:ring-tertiary text-on-surface"
            placeholder="Search systems..."
            type="text"
          />
        </div>
        {/* Nav tabs */}
        <nav className="flex gap-6">
          {["Buyer", "Vendor", "Admin"].map((label) => (
            <a
              key={label}
              href="#"
              className="text-label-caps font-label-caps text-on-surface-variant hover:text-primary cursor-pointer transition-all duration-200"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-4">
        <button className="relative text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-status-critical rounded-full border border-surface" />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">account_circle</span>
        </button>
      </div>
    </header>
  );
}

function MachineListItem({
  machine,
  selected,
  onClick,
}: {
  machine: MachineItem;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`p-4 hover:bg-surface-container-highest transition-colors cursor-pointer border-l-4 ${machine.borderColor} ${
        selected ? "bg-surface-container-highest" : ""
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-on-surface">{machine.name}</h3>
        <span
          className={`${machine.badgeClass} px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter`}
        >
          {machine.severity}
        </span>
      </div>
      <div className="flex justify-between text-body-sm text-on-surface-variant">
        <span>{machine.issue}</span>
        <span className={`font-mono-data ${machine.confColor}`}>
          {machine.confidence !== null
            ? `${machine.confidence}% Confidence`
            : "Optimal"}
        </span>
      </div>
      {machine.confidence !== null && (
        <div className="mt-3 h-1 w-full bg-graphite-border rounded-full overflow-hidden">
          <div
            className={`h-full ${machine.barColor}`}
            style={{ width: `${machine.confidence}%` }}
          />
        </div>
      )}
    </div>
  );
}

function AIReasoningCard({ confidence }: { confidence: string }) {
  return (
    <div className="bg-surface-container border-l-4 border-tertiary p-6 rounded-lg ai-glow relative overflow-hidden">
      {/* Background icon */}
      <div className="absolute right-4 top-4 opacity-10">
        <span className="material-symbols-outlined text-[64px]">psychology</span>
      </div>

      {/* Badge row */}
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-tertiary-container text-tertiary-fixed-dim px-2 py-0.5 rounded flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase">
          <span
            className="material-symbols-outlined text-[14px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            auto_awesome
          </span>{" "}
          AI Inference
        </span>
        <span className="text-body-sm text-on-surface-variant">
          Target: CNC-702 Mill
        </span>
      </div>

      <h3 className="text-headline-md font-headline-md text-on-surface mb-2">
        Predicted Failure: Spindle Bearing Wear
      </h3>
      <p className="text-body-md text-on-surface-variant max-w-2xl mb-4">
        Acoustic sensors detected a frequency shift in the 12-14kHz range over
        the last 48 hours. Combined with a 15% increase in motor amperage, our
        model predicts a critical failure within{" "}
        <span className="text-status-critical font-bold">12 operating hours</span>.
      </p>

      <div className="flex gap-4">
        <div className="bg-surface-container-high px-4 py-2 rounded">
          <p className="text-label-caps text-on-surface-variant">
            Confidence Score
          </p>
          <p className="text-headline-md font-mono-data text-tertiary">
            {confidence}
          </p>
        </div>
        <div className="bg-surface-container-high px-4 py-2 rounded">
          <p className="text-label-caps text-on-surface-variant">
            Recommended Action
          </p>
          <p className="text-headline-md font-headline-md text-status-high">
            Immediate Replacement
          </p>
        </div>
      </div>
    </div>
  );
}

function TelemetryChart() {
  // Simulated bar chart data for vibration + temperature
  const vibrationBars = [30, 42, 55, 48, 65, 72, 80, 74, 88, 94];
  const tempBars = [25, 30, 35, 38, 42, 50, 55, 60, 68, 75];

  return (
    <div className="bg-graphite-muted rounded-lg border border-graphite-border p-6 h-[400px] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-label-caps font-label-caps text-on-surface">
          Vibration &amp; Thermal Telemetry (72h)
        </h4>
        <div className="flex gap-4 text-body-sm">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-tertiary rounded-full" /> Vibration (m/s²)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-status-critical rounded-full" /> Temperature (°C)
          </span>
        </div>
      </div>

      {/* Chart area */}
      <div className="flex-1 w-full relative">
        {/* Grid lines */}
        <div className="absolute inset-0 border-l border-b border-graphite-border flex flex-col justify-between px-4 py-2 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-full border-t border-graphite-border/30 h-0" />
          ))}
        </div>

        {/* Dual bar columns */}
        <div className="absolute inset-0 flex items-end gap-1 px-6 pb-4">
          {vibrationBars.map((v, i) => (
            <div key={i} className="flex-1 flex items-end gap-0.5 h-full">
              <div
                className="flex-1 bg-tertiary/50 rounded-t-sm hover:bg-tertiary transition-colors"
                style={{ height: `${v}%` }}
              />
              <div
                className="flex-1 bg-status-critical/40 rounded-t-sm hover:bg-status-critical/60 transition-colors"
                style={{ height: `${tempBars[i]}%` }}
              />
            </div>
          ))}
        </div>

        {/* Trend overlay */}
        <div className="absolute bottom-4 right-4 bg-surface-container-highest/80 backdrop-blur-md p-3 rounded border border-graphite-border z-10">
          <p className="text-label-caps text-tertiary">Current Trend</p>
          <p className="text-headline-md font-mono-data text-on-surface">
            +12.4% Δ
          </p>
        </div>
      </div>
    </div>
  );
}

function WorkOrderCard() {
  return (
    <div className="bg-surface-container-low border border-graphite-border rounded-lg p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h4 className="text-headline-md font-headline-md text-on-surface">
            Work Order #4902
          </h4>
          <p className="text-body-sm text-on-surface-variant uppercase tracking-widest">
            Auto-Generated by AI Hub
          </p>
        </div>
        <span className="material-symbols-outlined text-on-surface-variant">
          qr_code_2
        </span>
      </div>

      <div className="space-y-4 mb-6">
        {[
          { icon: "person", label: "Assignee", value: "M. Kowalski" },
          { icon: "schedule", label: "Window", value: "Tonight, 22:00 - 02:00" },
          { icon: "location_on", label: "Zone", value: "South Bay, Line 4" },
        ].map(({ icon, label, value }) => (
          <div key={label} className="flex items-center gap-3">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
              {icon}
            </span>
            <span className="text-body-md text-on-surface-variant">
              {label}:{" "}
              <span className="text-on-surface font-bold">{value}</span>
            </span>
          </div>
        ))}
      </div>

      <button className="w-full py-3 bg-status-high text-on-primary font-bold rounded hover:brightness-110 transition-all flex items-center justify-center gap-2">
        <span className="material-symbols-outlined">send</span> Dispatch Order
      </button>
    </div>
  );
}

function PartsChecklist() {
  const [checked, setChecked] = useState<boolean[]>(
    PARTS.map((p) => p.checked)
  );

  return (
    <div className="bg-surface-container-low border border-graphite-border rounded-lg p-6">
      <h4 className="text-label-caps font-label-caps text-on-surface mb-4">
        Required Parts Checklist
      </h4>

      <div className="space-y-3">
        {PARTS.map((part, i) => (
          <label
            key={part.name}
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() =>
              setChecked((prev) =>
                prev.map((v, idx) => (idx === i ? !v : v))
              )
            }
          >
            <div
              className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                checked[i]
                  ? "border-tertiary bg-tertiary/10"
                  : "border-graphite-border group-hover:border-tertiary"
              }`}
            >
              {checked[i] && (
                <span
                  className="material-symbols-outlined text-[16px] text-tertiary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check
                </span>
              )}
            </div>
            <div className="flex-1">
              <p
                className={`text-body-md font-bold ${
                  checked[i] ? "text-on-surface" : "text-on-surface-variant"
                }`}
              >
                {part.name}
              </p>
              <p
                className={`text-[10px] ${
                  part.subColor ?? "text-on-surface-variant"
                }`}
              >
                {part.sub}
              </p>
            </div>
          </label>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-graphite-border">
        <button className="text-tertiary text-label-caps font-label-caps hover:underline">
          Requisition Missing Parts →
        </button>
      </div>
    </div>
  );
}

function InferenceHistoryTable() {
  const severityConfig: Record<
    LogRow["severity"],
    { dot: string; label: string }
  > = {
    Critical: { dot: "bg-status-critical", label: "Critical" },
    Warning: { dot: "bg-status-high", label: "Warning" },
    Optimal: { dot: "bg-status-ok", label: "Optimal" },
  };

  return (
    <div className="mt-8 bg-graphite-muted rounded-lg border border-graphite-border overflow-hidden">
      <div className="px-6 py-4 border-b border-graphite-border">
        <h4 className="text-label-caps font-label-caps text-on-surface">
          Global Inference History
        </h4>
      </div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-container-high/50 text-label-caps text-on-surface-variant">
            <th className="px-6 py-3 font-bold">Timestamp</th>
            <th className="px-6 py-3 font-bold">Source ID</th>
            <th className="px-6 py-3 font-bold">Event Type</th>
            <th className="px-6 py-3 font-bold">Severity</th>
            <th className="px-6 py-3 font-bold text-right">Confidence</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-graphite-border/50 text-body-sm">
          {LOG_ROWS.map((row) => {
            const cfg = severityConfig[row.severity];
            return (
              <tr
                key={row.timestamp}
                className="hover:bg-surface-container-highest/20 transition-colors"
              >
                <td className="px-6 py-4 font-mono-data">{row.timestamp}</td>
                <td className="px-6 py-4 text-tertiary-fixed">{row.sourceId}</td>
                <td className="px-6 py-4">{row.eventType}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                    {cfg.label}
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-mono-data">
                  {row.confidence}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Views ────────────────────────────────────────────────────────────────────

function DashboardView() {
  const [selectedMachine, setSelectedMachine] = useState<string>("CNC-702");
  const [confidence, setConfidence] = useState("94.2%");

  // Live confidence jitter
  useEffect(() => {
    const id = setInterval(() => {
      setConfidence((prev) => {
        const current = parseFloat(prev);
        const jitter = (Math.random() - 0.5) * 0.1;
        return (current + jitter).toFixed(1) + "%";
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="p-8 min-h-screen relative">
        {/* Page header */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-headline-lg font-headline-lg text-on-surface">
              Predictive Health Dashboard
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Real-time inference models across 12 active assembly lines.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-graphite-border rounded hover:bg-surface-container-high transition-colors text-label-caps font-label-caps">
              <span className="material-symbols-outlined text-[18px]">
                download
              </span>{" "}
              Export Report
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-secondary-container text-secondary-fixed border border-secondary-container rounded hover:brightness-110 transition-all text-label-caps font-label-caps">
              <span className="material-symbols-outlined text-[18px]">
                bolt
              </span>{" "}
              Run Diagnostics
            </button>
          </div>
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* ── Left: Machine list ── */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-graphite-muted rounded-lg border border-graphite-border overflow-hidden">
              <div className="px-4 py-3 border-b border-graphite-border flex justify-between items-center bg-surface-container-high">
                <span className="text-label-caps font-label-caps">
                  System Status Hierarchy
                </span>
                <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                  filter_list
                </span>
              </div>
              <div className="divide-y divide-graphite-border h-[600px] overflow-y-auto">
                {MACHINES.map((m) => (
                  <MachineListItem
                    key={m.id}
                    machine={m}
                    selected={selectedMachine === m.id}
                    onClick={() => setSelectedMachine(m.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Data visualizations ── */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <AIReasoningCard confidence={confidence} />
            <TelemetryChart />

            {/* Work order + parts grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <WorkOrderCard />
              <PartsChecklist />
            </div>
          </div>
        </div>

        {/* Inference history */}
        <InferenceHistoryTable />
        </div>

      <button className="fixed bottom-8 right-8 w-14 h-14 bg-status-high text-on-primary rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30">
        <span
          className="material-symbols-outlined text-[28px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          add_task
        </span>
      </button>
    </div>
  );
}

// ─── Main Layout ──────────────────────────────────────────────────────────────

import MachineCatalog from "./MachineCatalog";
import Tenders from "./Tenders";
import VendorDiscovery from "./vendors/VendorDiscovery";
import Maintenance from "./Maintenance";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  let Content;
  switch (activeTab) {
    case "Catalog":
      Content = MachineCatalog;
      break;
    case "Tenders":
      Content = Tenders;
      break;
    case "Vendors":
      Content = VendorDiscovery;
      break;
    case "Maintenance":
      Content = Maintenance;
      break;
    case "Dashboard":
    default:
      Content = DashboardView;
      break;
  }

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex">
      <SideNav activeTab={activeTab} setActiveTab={setActiveTab} />
      <TopNav />
      <main className="ml-60 pt-16 flex-1 min-h-screen">
        <Content />
      </main>
    </div>
  );
}
