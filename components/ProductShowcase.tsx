import {
  Cpu,
  Radio,
  Signal,
  Droplets,
  CloudRain,
  Compass,
  Activity,
  Thermometer,
  Sun,
  ShieldCheck,
  Volume2,
} from "lucide-react";

const COMPONENTS = [
  { icon: Cpu, name: "Low-power ESP32 microcontroller core" },
  { icon: Radio, name: "Integrated SX1278 LoRa RA-02 wireless module (433 MHz)" },
  { icon: Signal, name: "SIMCOM A7670E LTE backup cellular fallback module" },
  { icon: Droplets, name: "Capacitive soil moisture sensor" },
  { icon: CloudRain, name: "Tipping-bucket rain gauge" },
  { icon: Compass, name: "MPU-6050 terrain tilt axis sensor" },
  { icon: Activity, name: "SW-420 vibration sensor" },
  { icon: Thermometer, name: "DHT22 atmospheric monitor" },
  { icon: Sun, name: "Off-grid solar harvesting subsystem" },
  { icon: ShieldCheck, name: "Weather-resistant field enclosure" },
  { icon: Volume2, name: "On-board high-decibel acoustic alert siren" },
];

export default function ProductShowcase() {
  return (
    <section id="system" className="relative bg-base-950 py-24 sm:py-32 border-t border-neutral-900">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-yellow-500">
            System Architecture
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-neutral-100">
            The CLIFF All-in-One Integrated System
          </h2>
          <p className="mt-5 text-neutral-400 leading-relaxed">
            A single, high-efficiency deployment package containing the
            edge computing hardware unit, comprehensive multi-sensor
            payload, independent solar harvesting configuration, and
            remote telemetry hookups.
          </p>
        </div>

        <div className="mt-14 rounded-sm border border-yellow-500/30 bg-gradient-to-b from-base-900 to-base-950 shadow-hazard-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-neutral-800 px-8 py-7">
            <div>
              <h3 className="font-display text-2xl font-bold text-neutral-100">
                Complete Operational Field Unit
              </h3>
              <p className="text-sm text-neutral-500 mt-1">
                Hardware + software integration ecosystem
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-4xl font-bold text-yellow-400">
                $200 <span className="text-lg font-medium text-neutral-500">USD</span>
              </p>
              <p className="text-xs uppercase tracking-widest text-neutral-500">
                Total Project Budget
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-900">
            {COMPONENTS.map(({ icon: Icon, name }) => (
              <li
                key={name}
                className="flex items-start gap-3 bg-base-950 px-6 py-5 transition-colors duration-300 hover:bg-base-900"
              >
                <Icon size={20} className="mt-0.5 shrink-0 text-yellow-500" />
                <span className="text-sm text-neutral-300 leading-snug">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
