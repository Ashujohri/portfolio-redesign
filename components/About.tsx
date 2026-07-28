import Image from "next/image";

const facts = [
  { k: "location", v: "Gwalior, India" },
  { k: "experience", v: "6+ years" },
  { k: "current", v: "Frontend & FullStack @ EXL" },
  { k: "focus", v: "React / Next.js / TypeScript / Python" },
  { k: "open to", v: "Remote / Hybrid / Onsite" },
  { k: "phone", v: "+91-8889870969" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-11">
          <p className="font-mono text-xs tracking-[0.14em] text-gold uppercase font-bold mb-4 flex items-center gap-2">
            <span className="text-add">▸</span> About
          </p>
          <h2 className="font-mono font-bold text-2xl text-heading">Who&apos;s writing this code</h2>
        </div>

        <div className="grid md:grid-cols-[auto_1.4fr_1fr] gap-10 md:gap-12">
          <div className="flex md:block justify-center">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-gold/40 shrink-0">
              <Image
                src="/profile.png"
                alt="Ashutosh Johri"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 text-textDim text-[15.5px]">
            <p>
              I&apos;m a full stack engineer based in Gwalior, India, with six-plus years turning
              ambitious briefs into shipped software across ed-tech, finance, FMCG, and
              government domains.
            </p>
            <p>
              Today I&apos;m the sole India-based{" "}
              <strong className="text-heading">FullStack</strong> at EXL, independently
              driving architecture, code quality, and delivery across two live products:{" "}
              <strong className="text-heading">GCU HALO</strong>, Grand Canyon University&apos;s
              ed-tech portal, and{" "}
              <strong className="text-heading">Code Harbor</strong>, EXL&apos;s GenAI-powered
              multi-agent platform for migrating legacy codebases — I lead the frontend for its
              banking &amp; finance client implementation.
            </p>
            <p>
              My core stack is React, Next.js, TypeScript, Node.js, Python and GraphQL, with Redux and
              Zustand for state, and MySQL/PostgreSQL/MongoDB depending on what the product needs.
              I&apos;m currently expanding into FastAPI and AI chatbot development.
            </p>
            <p>
              I&apos;m open to remote, hybrid, or onsite roles — whatever gets me on the right team.
            </p>
            <p className="text-textFaint text-sm pt-1">
              Off the clock: cricket, wrestling, and singing — in no particular order of skill.
            </p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-6 h-fit">
            {facts.map((f, i) => (
              <div
                key={f.k}
                className={`flex justify-between py-2.5 text-[13.5px] ${
                  i !== facts.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <span className="font-mono text-textFaint">{f.k}</span>
                <span className="font-semibold text-right">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
