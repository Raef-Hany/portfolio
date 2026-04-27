"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/content/profile";

const links = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About" },
  { id: "stack", label: "Tech" },
  { id: "work", label: "Projects" },
  { id: "contact", label: "Contact" }
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 z-50 w-full px-6 py-4 transition-colors md:px-16 ${scrolled ? "border-b-4 border-ember bg-primary/95 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a href="#top" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-4 border-ember bg-primary font-display text-sm text-ember">R</span>
          <span className="whitespace-nowrap font-display text-[16px] text-white sm:text-[18px]">Raef Hany</span>
        </a>

        <div className="hidden flex-1 items-center justify-end gap-6 lg:flex lg:gap-9">
          {links.map((nav) => (
            <a key={nav.id} href={`#${nav.id}`} className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary transition-colors hover:text-ember lg:text-[12px]">
              {nav.label}
            </a>
          ))}
          <a href={profile.links.resume} download className="shrink-0 rounded-md border-4 border-ember bg-ember px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-primary hover:text-ember">
            Resume
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md border-4 border-ember bg-primary text-ember lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="absolute right-6 top-20 z-50 min-w-[200px] rounded-md border-4 border-ember bg-primary p-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((nav) => (
              <a key={nav.id} href={`#${nav.id}`} onClick={() => setOpen(false)} className="font-mono text-[12px] uppercase tracking-[0.2em] text-secondary hover:text-ember">
                {nav.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
