"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Background", href: "#background" },
  { label: "Overview", href: "#overview" },
  { label: "Core Values", href: "#values" },
  { label: "System Architecture", href: "#system" },
  { label: "Technical Specs", href: "#specs" },
  { label: "Engineering Team", href: "#team" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-base-950/80 backdrop-blur-md border-yellow-500/30"
          : "bg-transparent border-yellow-500/10"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="relative h-9 w-9 shrink-0">
            <Image
              src="/images/cliff-shield-logo.png"
              alt="CLIFF shield emblem"
              fill
              sizes="36px"
              className="object-contain drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]"
              priority
            />
          </span>
          <span className="font-display font-bold text-xl tracking-wide text-neutral-100">
            CLIFF
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-display text-sm font-medium tracking-wide text-neutral-300">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors duration-200 hover:text-yellow-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-sm border border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 transition-colors"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-yellow-500/20 bg-base-950/95 backdrop-blur-md">
          <ul className="flex flex-col px-5 py-4 gap-1 font-display text-base">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-neutral-300 hover:text-yellow-400 transition-colors border-b border-neutral-800 last:border-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
