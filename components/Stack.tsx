import { stack } from "@/lib/data";

export default function Stack() {
  return (
    <section id="stack" className="py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-11">
          <p className="font-mono text-xs tracking-[0.14em] text-gold uppercase font-bold mb-4 flex items-center gap-2">
            <span className="text-add">▸</span> Stack
          </p>
          <h2 className="font-mono font-bold text-2xl text-heading">Tools I reach for</h2>
        </div>

        {stack.map((group) => (
          <div key={group.label} className="mb-7">
            <div className="font-mono text-xs text-textFaint uppercase tracking-wider mb-3.5">
              {group.label}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className={`font-mono text-[13px] px-3.5 py-2 rounded-md border ${
                    group.core
                      ? "border-addDim bg-addDim text-addSoft"
                      : "border-border bg-surface text-text"
                  }`}
                >
                  {group.core && <span className="text-add">+ </span>}
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
