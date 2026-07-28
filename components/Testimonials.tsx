// Replace these with real quotes from managers/colleagues (LinkedIn recommendations work well)
const testimonials = [
  {
    quote: "Add a real quote here — LinkedIn recommendations are a great source.",
    name: "Name",
    role: "Role, Company",
  },
  {
    quote: "A second quote adds credibility without needing a full reference check.",
    name: "Name",
    role: "Role, Company",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-11">
          <p className="font-mono text-xs tracking-[0.14em] text-gold uppercase font-bold mb-4 flex items-center gap-2">
            <span className="text-add">▸</span> Testimonials
          </p>
          <h2 className="font-mono font-bold text-2xl text-heading">What people say</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-surface border border-border rounded-xl p-6">
              <p className="text-textDim text-[14.5px] mb-4">&ldquo;{t.quote}&rdquo;</p>
              <div className="font-mono text-xs text-heading">{t.name}</div>
              <div className="font-mono text-xs text-textFaint">{t.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
