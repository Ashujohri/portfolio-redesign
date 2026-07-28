const exploring = [
  {
    label: "LangChain & RAG pipelines",
    note: "Extending frontend work into the AI layer itself, not just consuming it.",
  },
  {
    label: "LLM API integration (Groq, Anthropic)",
    note: "Building full-stack chatbot apps — streaming responses, App Router, Express.",
  },
  {
    label: "Async Python backends",
    note: "FastAPI + PostgreSQL + SQLAlchemy, solo end-to-end, including migrations.",
  },
];

export default function Exploring() {
  return (
    <section id="exploring" className="py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-11">
          <p className="font-mono text-xs tracking-[0.14em] text-gold uppercase font-bold mb-4 flex items-center gap-2">
            <span className="text-add">▸</span> Currently exploring
          </p>
          <h2 className="font-mono font-bold text-2xl text-heading">
            What I&apos;m building toward
          </h2>
          <p className="text-textDim text-[15px] mt-3 max-w-[600px]">
            Frontend is where I ship, but the direction I&apos;m growing in is AI-native
            engineering — same instinct that led me to CodeHarbor, pointed at my own skill set.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {exploring.map((item) => (
            <div
              key={item.label}
              className="bg-surface border border-border rounded-xl p-5 border-l-2 border-l-gold"
            >
              <div className="font-mono text-sm font-bold text-heading mb-2">{item.label}</div>
              <p className="text-textDim text-[13.5px]">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
