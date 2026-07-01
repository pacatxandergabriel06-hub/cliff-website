import { Lightbulb, Cpu, Wrench } from "lucide-react";

const TEAM = [
  {
    name: "Xander Pacat",
    role: "Creative Director",
    icon: Lightbulb,
    focus:
      "System research, structural architecture, academic paper verification, and sourcing frameworks.",
  },
  {
    name: "Jacob Magtoto",
    role: "Software Engineer",
    icon: Cpu,
    focus:
      "Firmware programming, telemetry data structures, system integration, and software operations.",
  },
  {
    name: "Enzo Yutuc",
    role: "Hardware Engineer",
    icon: Wrench,
    focus:
      "Physical prototype development, sensor integration, power-circuit optimization, and structural builds.",
  },
];

export default function Team() {
  return (
    <section id="team" className="relative bg-base-950 py-24 sm:py-32 border-t border-neutral-900">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-yellow-500">
            Engineering Team
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-neutral-100">
            The People Behind CLIFF
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {TEAM.map(({ name, role, icon: Icon, focus }) => (
            <div
              key={name}
              className="group rounded-sm border border-neutral-800 bg-base-900/60 p-7 text-center transition-all duration-300 hover:border-yellow-500/50 hover:-translate-y-1"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-yellow-500/40 bg-base-950 transition-colors duration-300 group-hover:border-yellow-400">
                <Icon size={26} className="text-yellow-500" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-neutral-100">
                {name}
              </h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-yellow-500">
                {role}
              </p>
              <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                {focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
