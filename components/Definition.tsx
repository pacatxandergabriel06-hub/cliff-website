import dynamic from "next/dynamic";
import { Move3d } from "lucide-react";

const CliffModel = dynamic(() => import("./CliffModel"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-neutral-600 text-sm font-mono">
      Loading 3D model…
    </div>
  ),
});

export default function Definition() {
  return (
    <section id="overview" className="relative bg-base-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Copy side */}
          <div>
            <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-yellow-500">
              System Overview
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-neutral-100">
              What is CLIFF?
            </h2>
            <p className="mt-6 text-neutral-400 leading-relaxed text-base sm:text-lg">
              An autonomous, highly affordable landslide monitoring platform
              engineered specifically for resource-constrained environments.
              CLIFF bridges the gap between cost-prohibitive enterprise
              instrumentation and local safety requirements through a
              single, self-contained hardware unit paired with an
              integrated web telemetry platform.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm text-neutral-500">
              <Move3d size={18} className="text-yellow-500" />
              <span>Drag to rotate the hardware node — scroll to zoom.</span>
            </div>
          </div>

          {/* 3D viewport side */}
          <div className="relative h-[420px] sm:h-[480px] rounded-sm border border-neutral-800 bg-gradient-to-b from-base-900 to-base-950 overflow-hidden shadow-hazard-sm">
            <div className="absolute inset-0 topo-bg opacity-30" aria-hidden="true" />
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-yellow-500/80">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 animate-pulse" />
              CLIFF Hardware Node — Live Model
            </div>
            <CliffModel />
          </div>
        </div>
      </div>
    </section>
  );
}
