import React from "react";

export default function Maintenance() {
  return (
    <div className="p-8 max-w-container-max mx-auto h-full flex flex-col justify-center items-center">
      <div className="bg-surface-container border border-tertiary-fixed-dim/30 rounded-2xl p-12 text-center max-w-2xl w-full ai-glow relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute -top-24 -right-24 text-[200px] text-tertiary/5 select-none pointer-events-none material-symbols-outlined">
          engineering
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-tertiary/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(var(--color-tertiary),0.2)]">
            <span className="material-symbols-outlined text-[40px] text-tertiary">
              construction
            </span>
          </div>

          <h2 className="text-headline-lg font-headline-lg font-bold text-on-surface mb-4 tracking-tight">
            Maintenance Hub
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8 leading-relaxed max-w-lg mx-auto">
            The intelligent maintenance scheduling and predictive analysis engine is currently undergoing system calibration.
          </p>

          <div className="flex gap-4">
            <div className="px-6 py-3 bg-graphite-muted border border-graphite-border rounded-lg flex flex-col items-center min-w-[140px]">
              <span className="text-label-caps text-on-surface-variant mb-1">Status</span>
              <span className="text-body-md font-bold text-tertiary-fixed-dim animate-pulse">
                Calibrating...
              </span>
            </div>
            <div className="px-6 py-3 bg-graphite-muted border border-graphite-border rounded-lg flex flex-col items-center min-w-[140px]">
              <span className="text-label-caps text-on-surface-variant mb-1">ETA</span>
              <span className="text-body-md font-bold text-on-surface font-mono-data">
                T-minus 48h
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
