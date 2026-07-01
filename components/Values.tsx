import { Radar, Radio, BrainCircuit, Siren, Target, Eye } from "lucide-react";

const VALUES = [
  {
    icon: Radar,
    label: "To Detect",
    copy: "Continuous automated sensing of critical ground shifts.",
  },
  {
    icon: Radio,
    label: "To Relay",
    copy: "Low-power radio communication across rugged terrains.",
  },
  {
    icon: BrainCircuit,
    label: "To Forecast",
    copy: "Machine learning risk predictions before thresholds fail.",
  },
  {
    icon: Siren,
    label: "To Alert",
    copy: "Multi-channel localized life-safety warnings.",
  },
];

export default function Values() {
  return (
    <section id="values" className="relative bg-base-950 py-24 sm:py-32 border-t border-neutral-900">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-yellow-500">
            Core Values
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-neutral-100">
            What CLIFF Stands For
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUES.map(({ icon: Icon, label, copy }) => (
            <div
              key={label}
              className="group rounded-sm border border-neutral-800 bg-base-900/60 p-6 transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-1"
            >
              <Icon
                size={28}
                className="text-yellow-500 transition-transform duration-300 group-hover:scale-110"
              />
              <h3 className="mt-5 font-display text-lg font-bold text-neutral-100">
                {label}
              </h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                {copy}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-sm border border-neutral-800 bg-base-900/60 p-8 transition-colors duration-300 hover:border-yellow-500/50">
            <div className="flex items-center gap-3">
              <Target size={22} className="text-yellow-500" />
              <h3 className="font-display text-xl font-bold tracking-wide text-yellow-400">
                Mission
              </h3>
            </div>
            <p className="mt-4 text-neutral-400 leading-relaxed">
              To protect and preserve vulnerable slope-side communities
              through intelligent, autonomous, and cost-effective early
              warning infrastructure that eliminates decision latency
              during emergency geohazards.
            </p>
          </div>

          <div className="rounded-sm border border-neutral-800 bg-base-900/60 p-8 transition-colors duration-300 hover:border-yellow-500/50">
            <div className="flex items-center gap-3">
              <Eye size={22} className="text-yellow-500" />
              <h3 className="font-display text-xl font-bold tracking-wide text-yellow-400">
                Vision
              </h3>
            </div>
            <p className="mt-4 text-neutral-400 leading-relaxed">
              A future where scalable, edge-AI technology ensures zero
              casualties across mountainous and infrastructure-constrained
              hazard zones worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
