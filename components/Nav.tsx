"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { Links } from "@/lib/data";

const links = [
  { href: "#about", label: "about" },
  { href: "#stack", label: "stack" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#credentials", label: "credentials" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-bg/80 border-b border-border">
      <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-mono font-extrabold text-heading">
          ashutosh<span className="text-add">_</span>johri
        </span>

        <div className="hidden md:flex gap-7 font-mono text-sm text-textDim">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-gold transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={Links.ResumeLink}
            download
            className="hidden sm:inline-block font-mono text-xs border border-border rounded px-2.5 py-1.5 text-textDim hover:text-gold hover:border-gold transition-colors"
          >
            ↓ resume
          </a>
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            className="md:hidden border border-border rounded px-2 py-1 font-mono text-sm"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 py-5 bg-surface border-b border-border font-mono text-sm text-textDim">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
