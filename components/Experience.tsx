import { timeline } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-11">
          <p className="font-mono text-xs tracking-[0.14em] text-gold uppercase font-bold mb-4 flex items-center gap-2">
            <span className="text-add">▸</span> Experience (chronological)
          </p>
          <h2 className="font-mono font-bold text-2xl text-heading">Where I&apos;ve shipped</h2>
        </div>

        <div className="relative pl-7">
          <div className="absolute left-[6px] top-1.5 bottom-1.5 w-0.5 bg-border" />
          {timeline.map((entry, i) => (
            <div key={i} className="relative pb-10 last:pb-0">
              <div className="absolute -left-7 top-1 w-3 h-3 rounded-full bg-gold ring-2 ring-gold ring-offset-2 ring-offset-bg" />
              <div className="font-mono font-bold text-[15.5px] text-heading">
                {entry.role}
              </div>
              <div className="text-gold text-sm font-semibold mb-0.5">{entry.company}</div>
              <div className="font-mono text-textFaint text-xs mb-2.5">{entry.dates}</div>
              <ul className="list-disc pl-4.5 text-textDim text-[14.5px] space-y-1.5 marker:text-textFaint">
                {entry.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
