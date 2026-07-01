import { Globe2, TrendingUp, CircleDollarSign, MapPinned } from "lucide-react";

const STATS = [
  {
    icon: Globe2,
    stat: "5,091",
    unit: "lives lost",
    detail:
      "Recorded worldwide in 2025 across 663 fatal landslides, not counting events triggered by earthquakes — the second-worst year on record.",
    source: "The Landslide Blog, Eos.org (2025)",
  },
  {
    icon: TrendingUp,
    stat: "766",
    unit: "fatal landslides in 2024",
    detail:
      "The highest annual total ever recorded, breaking the previous record by more than 100 events as global rainfall intensity climbed.",
    source: "The Landslide Blog, Eos.org (2025)",
  },
  {
    icon: CircleDollarSign,
    stat: "$20B+",
    unit: "in damage every year",
    detail:
      "Landslides typically kill more than 4,500 people annually and cause tens of billions in economic losses — a burden that keeps growing.",
    source: "Petley (2012); Froude & Petley (2018)",
  },
  {
    icon: MapPinned,
    stat: "Top 10",
    unit: "provinces at risk",
    detail:
      "In the Philippines, the Mines and Geosciences Bureau ranks all six Cordillera provinces among the ten most landslide-susceptible in the country.",
    source: "Philippine Mines & Geosciences Bureau",
  },
];

export default function Background() {
  return (
    <section
      id="background"
      className="relative bg-base-950 py-24 sm:py-32 border-t border-neutral-900"
    >
      <div className="absolute inset-0 topo-bg opacity-20" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-3xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-yellow-500">
            Origin of the Problem
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-neutral-100">
            A Global Hazard, Growing Faster Than the Response
          </h2>
          <p className="mt-6 text-neutral-400 leading-relaxed text-base sm:text-lg">
            Landslides kill thousands of people every year across nearly
            every mountainous region on Earth, and the trend is moving in
            the wrong direction. Rising rainfall intensity, deforestation,
            and rapid settlement of steep terrain are pushing more
            communities into harm&rsquo;s way — while early-warning
            infrastructure remains rare, expensive, and concentrated in
            wealthier nations. The gap is widest exactly where the risk is
            highest: rural, resource-constrained mountain communities like
            those around Mt. Arayat, Pampanga.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map(({ icon: Icon, stat, unit, detail, source }) => (
            <div
              key={stat + unit}
              className="flex flex-col rounded-sm border border-neutral-800 bg-base-900/60 p-6 transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-1"
            >
              <Icon size={24} className="text-yellow-500" />
              <p className="mt-5 font-display text-3xl font-bold text-neutral-100">
                {stat}
              </p>
              <p className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
                {unit}
              </p>
              <p className="mt-3 text-sm text-neutral-400 leading-relaxed flex-1">
                {detail}
              </p>
              <p className="mt-4 text-[11px] font-mono text-neutral-600">
                {source}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
