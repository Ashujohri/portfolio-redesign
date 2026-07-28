"use client";

import { highlights, Links } from "@/lib/data";

const diffLines = [
  { text: "const dev = genericDeveloper();", type: "del" as const },
  { text: "const dev = new Engineer({", type: "add" as const },
  { text: '  name: "Ashutosh Johri",', type: "add" as const },
  { text: '  role: "Frontend Lead, India Team",', type: "add" as const },
  {
    text: '  stack: ["React", "Next.js", "Node.js", "TypeScript", "Python"],',
    type: "add" as const,
  },
  { text: '  impact: "50%+ page load improvement"', type: "add" as const },
  { text: "});", type: "add" as const },
];

export default function Hero() {
  return (
    <section className="pt-20 pb-16 px-6">
      <div className="max-w-[640px] mx-auto mb-10 rounded-xl border border-border bg-surface overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-2 px-4 py-2.5 bg-surfaceAlt border-b border-border">
          <span className="w-2.5 h-2.5 rounded-full bg-del" />
          <span className="w-2.5 h-2.5 rounded-full bg-gold" />
          <span className="w-2.5 h-2.5 rounded-full bg-add" />
          <span className="font-mono text-xs text-textFaint ml-2">
            migrate.diff
          </span>
        </div>
        <div className="p-6 font-mono text-sm md:text-[14.5px] min-h-[190px]">
          {diffLines.map((line, i) => (
            <div
              key={i}
              className={`diff-line whitespace-pre ${
                line.type === "del" ? "text-textFaint" : "text-addSoft"
              }`}
              style={{ animationDelay: `${i * 0.28}s` }}
            >
              <span className={line.type === "del" ? "text-del" : "text-add"}>
                {line.type === "del" ? "- " : "+ "}
              </span>
              {line.text}
            </div>
          ))}
          <span className="inline-block w-2 h-4 bg-gold cursor-blink align-middle" />
        </div>
      </div>

      <div className="max-w-[720px] mx-auto text-center">
        <p className="font-mono text-xs tracking-[0.14em] text-gold uppercase font-bold mb-4 flex items-center justify-center gap-2">
          <span className="text-add">▸</span> Senior Full Stack Developer ·
          Frontend Lead · 6+ yrs
        </p>
        <h1 className="font-mono font-bold text-3xl md:text-4xl lg:text-[44px] leading-tight text-heading mb-4">
          - Sole India-based frontend shipping enterprise AI products{" "}
          <span className="text-gold">
            + Frontend Lead shipping enterprise AI products, end-to-end
          </span>
          .
        </h1>
        <p className="text-textDim text-base md:text-[17px] max-w-[560px] mx-auto mb-8">
          I own frontend architecture, drive performance, and lead delivery for
          two live EXL products — GCU HALO and Code Harbor — while working
          across the full stack from React to FastAPI.
        </p>
        <div className="flex gap-3.5 justify-center flex-wrap mb-12">
          <a
            href="#projects"
            className="font-mono text-sm font-bold px-6 py-3 rounded-md bg-gold text-onGold hover:brightness-110 hover:-translate-y-0.5 transition-all"
          >
            View Projects
          </a>
          <a
            href={Links.ResumeLink}
            download
            className="font-mono text-sm font-bold px-6 py-3 rounded-md border border-border hover:border-add hover:text-add transition-all"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="font-mono text-sm font-bold px-6 py-3 rounded-md border border-border hover:border-add hover:text-add transition-all"
          >
            Get in touch
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 border-t border-border pt-8">
          {highlights.map((h) => (
            <div key={h.label}>
              <div className="font-mono font-bold text-2xl md:text-3xl text-gold">
                {h.value}
              </div>
              <div className="text-textFaint text-xs mt-1 leading-snug">
                {h.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
