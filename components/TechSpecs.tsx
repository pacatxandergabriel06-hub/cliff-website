import { Terminal, ShieldAlert } from "lucide-react";
import RiskFormula from "./RiskFormula";

const VARIABLES = [
  { symbol: "R", meaning: "Risk score — the deterministic output driving alert state" },
  { symbol: "M", meaning: "Capacitive soil moisture (%)" },
  { symbol: "P", meaning: "Rainfall intensity (mm/hr), capped at 20" },
  { symbol: "H", meaning: "Relative humidity (%)" },
  { symbol: "Tx / Ty", meaning: "Terrain angular displacement axes from the MPU-6050" },
  { symbol: "V", meaning: "Discrete binary SW-420 vibration trigger offset" },
];

const ALERT_STATES = [
  {
    level: "GREEN",
    range: "R < 40",
    color: "text-alert-green",
    dot: "bg-alert-green",
    border: "border-alert-green/30",
    label: "Safe",
    response:
      "Routine monitoring. Standard adaptive deep-sleep interval to conserve power.",
  },
  {
    level: "AMBER",
    range: "40 ≤ R < 70",
    color: "text-alert-amber",
    dot: "bg-alert-amber",
    border: "border-alert-amber/30",
    label: "Warning",
    response:
      "Escalating-frequency sensor checks. Dispatches immediate SMS alerts via LTE to pre-registered emergency response contacts.",
  },
  {
    level: "RED",
    range: "R ≥ 70",
    color: "text-alert-red",
    dot: "bg-alert-red",
    border: "border-alert-red/30",
    label: "High Risk",
    response:
      "High-frequency sampling. Activates the on-board high-decibel acoustic siren, dispatches priority SMS warnings, and pushes real-time emergency flags to the dashboard.",
  },
];

export default function TechSpecs() {
  return (
    <section id="specs" className="relative bg-base-950 py-24 sm:py-32 border-t border-neutral-900">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-yellow-500">
            Technical Specifications
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-neutral-100">
            The Risk Evaluation Framework
          </h2>
          <p className="mt-5 text-neutral-400 leading-relaxed">
            A single deterministic equation, evaluated on-device, drives
            every life-safety warning CLIFF issues.
          </p>
        </div>

        {/* Formula block */}
        <div className="mt-14 rounded-sm border border-yellow-500/30 bg-base-900/70 shadow-hazard-sm overflow-hidden">
          <div className="flex items-center gap-2 border-b border-neutral-800 px-6 py-3 font-mono text-xs uppercase tracking-widest text-neutral-500">
            <Terminal size={14} className="text-yellow-500" />
            risk_evaluation.formula
          </div>
          <div className="flex justify-center px-6 py-10">
            <RiskFormula />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-neutral-900 border-t border-neutral-800">
            {VARIABLES.map((v) => (
              <div key={v.symbol} className="flex items-baseline gap-3 bg-base-900/70 px-6 py-4">
                <span className="font-mono text-sm font-semibold text-yellow-400 shrink-0">
                  {v.symbol}
                </span>
                <span className="text-sm text-neutral-400">{v.meaning}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Alert level state table */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <ShieldAlert size={20} className="text-yellow-500" />
            <h3 className="font-display text-2xl font-bold text-neutral-100">
              Alert Level State Table
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {ALERT_STATES.map((s) => (
              <div
                key={s.level}
                className={`rounded-sm border ${s.border} bg-base-900/60 p-6 transition-transform duration-300 hover:-translate-y-1`}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${s.dot} animate-pulse`} />
                  <span className={`font-display font-bold tracking-widest ${s.color}`}>
                    {s.level}
                  </span>
                  <span className="text-xs text-neutral-500">({s.label})</span>
                </div>
                <p className="mt-2 font-mono text-sm text-neutral-400">{s.range}</p>
                <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                  {s.response}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
