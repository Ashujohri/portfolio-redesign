"use client";

import { useState } from "react";
import { projects, Project } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-11">
          <p className="font-mono text-xs tracking-[0.14em] text-gold uppercase font-bold mb-4 flex items-center gap-2">
            <span className="text-add">▸</span> Projects
          </p>
          <h2 className="font-mono font-bold text-2xl text-heading">Hover for impact</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onDetailClick={setActive} />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
