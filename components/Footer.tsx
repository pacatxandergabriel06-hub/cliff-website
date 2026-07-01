import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative border-t border-yellow-500/20 bg-base-950">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="relative h-8 w-8 shrink-0">
              <Image
                src="/images/cliff-shield-logo.png"
                alt="CLIFF shield emblem"
                fill
                sizes="32px"
                className="object-contain"
              />
            </span>
            <span className="font-display font-bold text-neutral-100 tracking-wide">
              CLIFF
            </span>
          </div>

          {/* Project reference badge */}
          <div className="flex items-center gap-2 rounded-sm border border-neutral-800 px-4 py-2 text-xs font-mono uppercase tracking-widest text-neutral-500">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />
            FIRA — Field Innovation &amp; Research Application
          </div>
        </div>

        <p className="mt-8 text-center sm:text-left text-xs text-neutral-500 leading-relaxed max-w-2xl">
          CLIFF is a localized geohazard decision-support system designed
          to complement official institutional disaster management
          procedures.
        </p>

        <p className="mt-6 text-center sm:text-left text-xs text-neutral-600">
          © {new Date().getFullYear()} CLIFF Project Team. Built for Mt.
          Arayat, Pampanga.
        </p>
      </div>
    </footer>
  );
}
