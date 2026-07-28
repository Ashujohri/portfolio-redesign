import { Links } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="bg-surface border border-border rounded-xl p-11 text-center">
          <h2 className="font-mono font-bold text-2xl text-heading mb-2.5">
            Let&apos;s build something
          </h2>
          <p className="text-textDim mb-6">
            Open to remote, hybrid, or onsite full stack / frontend, backend & fullstack roles. Fastest way to
            reach me is email or LinkedIn.
          </p>
          <div className="flex gap-3.5 justify-center flex-wrap">
            <a
              href="mailto:ashutoshjohri5@gmail.com"
              className="font-mono text-sm font-bold px-6 py-3 rounded-md bg-gold text-onGold hover:brightness-110 transition-all"
            >
              Email me
            </a>
            <a
              href="https://www.linkedin.com/in/ashutosh-johri/"
              className="font-mono text-sm font-bold px-6 py-3 rounded-md border border-border hover:border-add hover:text-add transition-all"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Ashujohri"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm font-bold px-6 py-3 rounded-md border border-border hover:border-add hover:text-add transition-all"
            >
              GitHub
            </a>
            <a
              href={Links.ResumeLink}
              download
              className="font-mono text-sm font-bold px-6 py-3 rounded-md border border-border hover:border-add hover:text-add transition-all"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
      <footer className="text-center font-mono text-xs text-textFaint pt-16">
        © 2026 Ashutosh Johri — built with React, shipped with intent.
      </footer>
    </section>
  );
}
