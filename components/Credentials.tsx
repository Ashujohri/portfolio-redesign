import { education, certifications } from "@/lib/data";

export default function Credentials() {
  return (
    <section id="credentials" className="py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-11">
          <p className="font-mono text-xs tracking-[0.14em] text-gold uppercase font-bold mb-4 flex items-center gap-2">
            <span className="text-add">▸</span> Education &amp; Recognition
          </p>
          <h2 className="font-mono font-bold text-2xl text-heading">Credentials</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="font-mono text-xs text-textFaint uppercase tracking-wider mb-4">
              Education
            </div>
            <div className="space-y-4">
              {education.map((e) => (
                <div key={e.degree} className="bg-surface border border-border rounded-lg p-4">
                  <div className="font-mono font-bold text-sm text-heading">{e.degree}</div>
                  <div className="text-textDim text-sm">{e.school}</div>
                  <div className="font-mono text-textFaint text-xs mt-1">{e.dates}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-xs text-textFaint uppercase tracking-wider mb-4">
              Certifications &amp; Recognition
            </div>
            <div className="space-y-4">
              {certifications.map((c) => (
                <div key={c.title} className="bg-surface border border-border rounded-lg p-4">
                  <div className="font-mono font-bold text-sm text-heading">{c.title}</div>
                  <div className="text-textDim text-sm">{c.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
