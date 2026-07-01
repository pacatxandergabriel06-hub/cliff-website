import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-base-950 pt-16"
    >
      {/* Topographic grid backdrop */}
      <div className="absolute inset-0 topo-bg opacity-60 mask-fade-b" aria-hidden="true" />

      {/* Radial hazard glow emanating from the shield */}
      <div
        className="absolute inset-0 bg-radial-hazard"
        aria-hidden="true"
      />

      {/* Radiating hazard rays, styled after the FIRA reference key art */}
      <svg
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] max-w-none opacity-20"
        viewBox="0 0 1400 700"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <line
            key={i}
            x1="700"
            y1="0"
            x2={700 + 900 * Math.cos((i * Math.PI) / 12)}
            y2={900 * Math.sin((i * Math.PI) / 12)}
            stroke="#eab308"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-4xl">
        {/* Shield emblem */}
        <div className="relative h-28 w-28 sm:h-36 sm:w-36 mb-6 animate-pulse-glow">
          <Image
            src="/images/cliff-shield-logo.png"
            alt="CLIFF shield emblem — a monitoring node watching over a mountain slope"
            fill
            sizes="144px"
            className="object-contain drop-shadow-[0_0_35px_rgba(234,179,8,0.45)]"
            priority
          />
        </div>

        <h1 className="font-display font-bold text-7xl sm:text-8xl md:text-9xl tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-yellow-500 to-yellow-700 text-glow">
          CLIFF
        </h1>

        <p className="mt-3 font-display text-lg sm:text-2xl font-semibold tracking-wide text-neutral-200">
          Critical Landslide Instability Forecast Framework
        </p>

        <p className="mt-5 font-display text-sm sm:text-base font-bold tracking-[0.15em] uppercase text-neutral-300">
          Protecting communities where{" "}
          <span className="text-yellow-400">minutes matter most</span>
        </p>

        <p className="mt-6 max-w-2xl text-sm sm:text-base text-neutral-400 leading-relaxed">
          A specialized, LoRa-based landslide detection and AI risk
          assessment framework engineered for the high-risk failure
          corridors of Mt. Arayat, Pampanga.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#system"
            className="inline-flex items-center justify-center rounded-sm bg-yellow-500 px-7 py-3 font-display font-semibold tracking-wide text-base-950 shadow-hazard-sm transition-all duration-300 hover:bg-yellow-400 hover:shadow-hazard"
          >
            Explore System Architecture
          </a>
          <a
            href="#team"
            className="inline-flex items-center justify-center rounded-sm border border-yellow-500/50 px-7 py-3 font-display font-semibold tracking-wide text-yellow-400 transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-500/10"
          >
            Meet the Engineering Team
          </a>
        </div>
      </div>

      <a
        href="#overview"
        aria-label="Scroll to the overview section"
        className="absolute bottom-8 z-10 text-yellow-500/70 hover:text-yellow-400 transition-colors animate-bounce"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
