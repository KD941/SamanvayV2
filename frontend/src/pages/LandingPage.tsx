import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Samanvay — Industrial Intelligence Hub
 * Landing Page
 *
 * Translated from Stitch project 727538597813770105
 * Screen: Samanvay — Landing Page (91b7845242ed4a80af540118a5bf542b)
 */

// ─── Sub-components ──────────────────────────────────────────────────────────

function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="h-16 fixed top-0 right-0 left-0 z-50 bg-surface/80 backdrop-blur-md border-b border-graphite-border flex justify-between items-center px-margin-desktop w-full">
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-8">
        <span className="text-headline-md font-headline-md font-bold text-primary tracking-tighter">
          SAMANVAY
        </span>
        <nav className="hidden md:flex gap-6">
          <a className="text-label-caps font-label-caps text-tertiary-fixed-dim border-b-2 border-tertiary-fixed-dim pb-1 transition-all duration-200" href="#">
            INDUSTRIAL
          </a>
          <a className="text-label-caps font-label-caps text-on-surface-variant hover:text-primary transition-all duration-200" href="#">
            SOLUTIONS
          </a>
          <a className="text-label-caps font-label-caps text-on-surface-variant hover:text-primary transition-all duration-200" href="#">
            NETWORK
          </a>
        </nav>
      </div>

      {/* Right: Search + Auth */}
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-surface-container-low px-3 py-1.5 border border-graphite-border rounded">
          <span className="material-symbols-outlined text-body-sm text-on-surface-variant mr-2">search</span>
          <input
            className="bg-transparent border-none focus:ring-0 text-body-sm p-0 w-48 placeholder:text-on-surface-variant"
            placeholder="Search systems..."
            type="text"
          />
        </div>
        <button className="text-label-caps font-label-caps text-on-surface border border-graphite-border px-4 py-2 hover:bg-surface-container-high transition-colors">
          SIGN IN
        </button>
        <button
          onClick={() => navigate("/dashboard")}
          className="text-label-caps font-label-caps bg-status-high text-on-primary-fixed font-bold px-4 py-2 hover:opacity-90 transition-opacity"
        >
          REQUEST DEMO
        </button>
      </div>
    </header>
  );
}

function HeroSection() {
  const navigate = useNavigate();
  const h1Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h1 = h1Ref.current;
    if (!h1) return;
    h1.style.opacity = "0";
    h1.style.transform = "translateY(20px)";
    const timer = setTimeout(() => {
      h1.style.transition = "all 1s cubic-bezier(0.2, 0.8, 0.2, 1)";
      h1.style.opacity = "1";
      h1.style.transform = "translateY(0)";
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-[921px] flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop overflow-hidden">
      <div className="absolute inset-0 industrial-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 mesh-gradient pointer-events-none" />

      {/* AI Reasoning Overlay */}
      <div className="absolute top-1/4 left-10 hidden lg:block opacity-40">
        <div className="border-l-2 border-tertiary p-4 bg-surface-container-low/50 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-tertiary text-body-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
              auto_awesome
            </span>
            <span className="text-label-caps font-label-caps text-tertiary">LIVE INFERENCE</span>
          </div>
          <div className="font-mono-data text-mono-data text-on-surface-variant leading-tight">
            MODEL: SAMANVAY-V4<br />
            LATENCY: 14ms<br />
            THROUGHPUT: 1.2M tokens/s
          </div>
        </div>
      </div>

      <div className="z-10 max-w-4xl">
        <div className="inline-flex items-center gap-2 bg-surface-container-lowest border border-graphite-border px-3 py-1 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-status-ok animate-pulse" />
          <span className="text-label-caps font-label-caps text-on-surface-variant uppercase tracking-widest">
            Powering Industrial Sovereignty
          </span>
        </div>

        <h1
          ref={h1Ref}
          className="text-[clamp(40px,8vw,84px)] font-headline-lg leading-[0.95] mb-6 tracking-tight font-extrabold uppercase"
        >
          The{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-tertiary to-status-high">
            Intelligence
          </span>{" "}
          Layer <br />of Industry.
        </h1>

        <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
          Deploy heavy-duty AI decision models across your procurement, logistics, and field operations. Built for reliability. Accelerated by AMD Instinct™.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => navigate("/dashboard")}
            className="group relative px-8 py-4 bg-status-high text-on-primary-fixed font-bold text-label-caps font-label-caps tracking-widest overflow-hidden transition-all active:scale-95"
          >
            <span className="relative z-10">START DEPLOYMENT</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>

          <div className="flex items-center gap-2 px-6 py-4 border border-graphite-border hover:border-tertiary transition-colors cursor-pointer group">
            <span className="material-symbols-outlined text-on-surface-variant group-hover:text-tertiary">play_circle</span>
            <span className="text-label-caps font-label-caps text-on-surface uppercase">Watch System Preview</span>
          </div>
        </div>
      </div>

      {/* AMD Branding */}
      <div className="mt-20 z-10 flex flex-col items-center">
        <p className="text-label-caps font-label-caps text-on-surface-variant mb-4 tracking-widest">
          EXCLUSIVELY OPTIMIZED FOR
        </p>
        <div className="flex items-center gap-8 opacity-60 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-3">
            <img
              className="h-6 w-auto grayscale brightness-200"
              alt="AMD Instinct hardware logo"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDizzXxxyuiQ896FF6iGYUcH8RsCoi4FW4fkwjka7d3RjFIVvDvwlbKM4Zns4VvXZg7keohlMKjTlMayy7TMtIPYYfN60m8WC1Ss8IQdimj3ybVCMim0NjXfqlrh3nNGyf1EM_DgEDiOIqpj7oOca-xRDbdbMagTaXPLw2EZYjBHIo6Ge8YM0UEYnsLpRi0LnHm7FlqMIyCS2h7qWoYTP9J2foky26GRY-8KgqMLghe0T-_kvxSIvw"
            />
            <span className="text-headline-md font-headline-md font-bold tracking-tighter">AMD Instinct™ MI300X</span>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ModelCardCompactProps {
  modelId: string;
  title: string;
  description: string;
}

function ModelCardCompact({ modelId, title, description }: ModelCardCompactProps) {
  return (
    <div className="bg-surface-container-low border border-graphite-border p-6 hover:bg-surface-container-high transition-colors">
      <h4 className="text-label-caps font-label-caps text-status-high mb-2">{modelId}</h4>
      <h3 className="text-body-lg font-bold mb-2">{title}</h3>
      <p className="text-body-sm text-on-surface-variant">{description}</p>
    </div>
  );
}

function DecisionModelsSection() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="mb-16">
        <div className="flex items-center gap-4 mb-2">
          <div className="h-px w-12 bg-status-high" />
          <span className="text-label-caps font-label-caps text-status-high tracking-widest uppercase">
            7 Native Decision Models
          </span>
        </div>
        <h2 className="text-headline-lg font-headline-lg uppercase mb-4">
          Autonomous Reasoning Clusters
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Model 1 — large */}
        <div className="md:col-span-8 bg-surface-container-low border border-graphite-border p-8 relative group overflow-hidden h-[400px] flex flex-col justify-end">
          <div
            className="absolute inset-0 opacity-30 group-hover:scale-105 transition-transform duration-700 bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAnP2JbF149YJ-vbXrxQ-ZSqVdfecr230OjUIF8c-Giecyok1k8ApWsS9bxG9zJBhXha8__SsdMLbMLiTMYUxX-sPNQkTHbPTyn6LZRFWxmo-p7c_HBYImQ5ca5xGhe_Bj4u5hdlU3ix9tM29ROBEeQjZVxxj8571NPgj2Fm5hPmG13VWnnPho9tgucoEHPD9xEXA93jmvDB12OO4pQkpS3-96gGRXwCLSOZnRqEWADaC5KiFuGpg0')" }}
          />
          <div className="relative z-10">
            <div className="logic-badge-ai inline-flex items-center gap-2 bg-surface-container-lowest/80 backdrop-blur px-3 py-1 rounded mb-4">
              <span className="material-symbols-outlined text-tertiary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              <span className="text-label-caps font-label-caps text-tertiary">MODEL S-1: GLOBAL SOURCING</span>
            </div>
            <h3 className="text-headline-md font-headline-md mb-2">Vendor Ranking &amp; Risk Scoring</h3>
            <p className="text-on-surface-variant max-w-md">
              Proprietary logic models that analyze vendor reliability, geopolitical risk, and ESG compliance in real-time across 4M+ entities.
            </p>
          </div>
        </div>

        {/* Model 2 */}
        <div className="md:col-span-4 bg-surface-container-high border border-graphite-border p-8 flex flex-col">
          <span className="material-symbols-outlined text-status-high text-4xl mb-6">engineering</span>
          <h3 className="text-headline-md font-headline-md mb-4">Predictive Asset Maintenance</h3>
          <p className="text-body-md text-on-surface-variant mb-8">
            MI300X-accelerated sensor fusion predicting failure 72 hours before critical downtime events.
          </p>
          <div className="mt-auto border-t border-graphite-border pt-4 flex justify-between items-center">
            <span className="font-mono-data text-mono-data text-status-ok">99.8% CONFIDENCE</span>
            <span className="material-symbols-outlined text-on-surface-variant">arrow_forward</span>
          </div>
        </div>

        {/* Model 3 */}
        <div className="md:col-span-4 bg-surface-container-low border border-graphite-border p-8 flex flex-col">
          <span className="material-symbols-outlined text-tertiary text-4xl mb-6">route</span>
          <h3 className="text-headline-md font-headline-md mb-4">Autonomous Logistics Hub</h3>
          <p className="text-body-md text-on-surface-variant">
            Multi-modal routing engine that optimizes for cost, carbon, and velocity simultaneously.
          </p>
          <div className="mt-8 bg-surface-container-lowest p-4 rounded border border-graphite-border">
            <div className="flex justify-between mb-2">
              <span className="text-label-caps font-label-caps text-on-surface-variant">EFFICIENCY GAIN</span>
              <span className="text-label-caps font-label-caps text-tertiary">+22%</span>
            </div>
            <div className="h-1 bg-graphite-border rounded-full overflow-hidden">
              <div className="h-full bg-tertiary w-[75%]" />
            </div>
          </div>
        </div>

        {/* Models 4–7 */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter">
          <ModelCardCompact modelId="MODEL S-4" title="Energy Grid Balancer" description="AI-driven demand response for heavy industrial plant operations." />
          <ModelCardCompact modelId="MODEL S-5" title="Inventory Horizon" description="Predictive stocking models for high-turnover industrial parts." />
          <ModelCardCompact modelId="MODEL S-6" title="Contract Reasoner" description="NLP cluster for detecting unfavorable clauses in complex MSAs." />
          <ModelCardCompact modelId="MODEL S-7" title="Workforce Allocator" description="Heuristic-based skill matching for field engineering teams." />
        </div>
      </div>
    </section>
  );
}

function HardwareSection() {
  return (
    <section className="py-24 bg-surface-container-lowest relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid md:grid-cols-2 items-center gap-16">
        <div className="relative group">
          <div className="absolute -inset-4 bg-tertiary/10 blur-3xl opacity-50 group-hover:opacity-80 transition-opacity" />
          <img
            className="relative z-10 w-full rounded border border-graphite-border shadow-2xl"
            alt="AMD Instinct MI300X AI accelerator chip"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6fk0IkIpOegL0j-vOnA_jeh2RqoyY7IiNhtfNPnBskKIVzEzeqCQI91v5NcrJnHtU9hTdVPU7gZlaLP-qj_uAj6B_8TwBilbmLGsG03yZTLhKr6P3fBreTZ6TZYDhrYMtgaqGI4Ut0erD35S4NKGgB0rWi07fr-xgETlAKJMoAK6gW-3-Uq6VVVfWDzHs-_X4hir7Uds-X-_nz7T_hTeVfbCIYdINT5WpTdtaKpPH2McekxT2uQ0"
          />
          <div className="absolute -bottom-8 -right-8 bg-surface-container-high border border-tertiary p-6 z-20 hidden lg:block">
            <div className="text-headline-md font-headline-md text-tertiary mb-1">192GB</div>
            <div className="text-label-caps font-label-caps text-on-surface-variant">HBM3 MEMORY CAPACITY</div>
          </div>
        </div>

        <div>
          <h2 className="text-headline-lg font-headline-lg uppercase mb-6 leading-tight">
            Engineered for the <br /> Inference Era
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8">
            Samanvay leverages the massive memory bandwidth of <strong>AMD Instinct™ MI300X</strong> to run our 7 heavy-duty models concurrently on a single node. This isn't just AI—it's high-velocity industrial reasoning.
          </p>
          <ul className="space-y-4 mb-10">
            {[
              "Direct-to-Metal Optimization (ROCm™ 6.0)",
              "3.4x Faster Inference than Standard Clusters",
              "On-Premise Deployment for Data Sovereignty",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-status-ok">check_circle</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button className="px-8 py-4 border border-tertiary text-tertiary font-bold text-label-caps font-label-caps tracking-widest hover:bg-tertiary hover:text-on-tertiary transition-all">
            VIEW HARDWARE SPECS
          </button>
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  const navigate = useNavigate();

  return (
    <section className="py-32 relative text-center">
      <div className="absolute inset-0 industrial-grid opacity-10" />
      <div className="max-w-3xl mx-auto px-margin-mobile relative z-10">
        <h2 className="text-[40px] font-headline-lg font-extrabold uppercase mb-6 tracking-tighter">
          Command the Industrial Frontier.
        </h2>
        <p className="text-body-lg text-on-surface-variant mb-12">
          Join 40+ Tier-1 industrial organizations using Samanvay to automate the logic of complex operations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/dashboard")}
            className="px-12 py-5 bg-status-high text-on-primary-fixed font-bold text-label-caps font-label-caps tracking-widest hover:scale-105 transition-transform"
          >
            DEPLOY NOW
          </button>
          <button className="px-12 py-5 border border-graphite-border bg-surface-container-high/50 backdrop-blur text-on-surface font-bold text-label-caps font-label-caps tracking-widest hover:bg-surface-container-high transition-colors">
            SPEAK WITH AN ENGINEER
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-graphite-border py-12">
      <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-12">
        <div className="col-span-2 md:col-span-1">
          <span className="text-headline-md font-headline-md font-bold text-primary tracking-tighter mb-4 block">SAMANVAY</span>
          <p className="text-body-sm text-on-surface-variant max-w-xs">
            The world's first industrial intelligence hub purpose-built for the AMD Instinct platform.
          </p>
        </div>
        {[
          { heading: "Product", links: ["Decision Models", "Hardware Nodes", "Case Studies"] },
          { heading: "Platform", links: ["API Documentation", "System Security", "Network Status"] },
          { heading: "Legal", links: ["Privacy Policy", "Terms of Service", "Trade Controls"] },
        ].map(({ heading, links }) => (
          <div key={heading}>
            <h4 className="text-label-caps font-label-caps text-on-surface mb-6 uppercase">{heading}</h4>
            <ul className="space-y-3 text-body-sm text-on-surface-variant">
              {links.map((link) => (
                <li key={link}>
                  <a className="hover:text-tertiary transition-colors" href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop mt-16 pt-8 border-t border-graphite-border flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-label-caps font-label-caps text-on-surface-variant">
          © 2024 SAMANVAY INTELLIGENCE SYSTEMS. ALL RIGHTS RESERVED.
        </span>
        <div className="flex gap-6">
          {["share", "settings", "help"].map((icon) => (
            <span key={icon} className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">{icon}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── Page export ──────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="font-body-md text-body-md overflow-x-hidden">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <DecisionModelsSection />
        <HardwareSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
