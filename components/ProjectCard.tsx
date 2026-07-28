"use client";

import Image from "next/image";
import { Project } from "@/lib/data";

export default function ProjectCard({
  project,
  onDetailClick,
}: {
  project: Project;
  onDetailClick: (project: Project) => void;
}) {
  return (
    <div className="group bg-surface border border-border rounded-xl overflow-hidden transition-all hover:border-add hover:-translate-y-1">
      {project.image && (
        <button
          onClick={() => onDetailClick(project)}
          className="block w-full aspect-video relative overflow-hidden border-b border-border bg-surfaceAlt"
          aria-label={`View screenshot of ${project.name}`}
        >
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </button>
      )}

      <div className="p-6">
        <div className="font-mono font-bold text-base text-heading mb-1.5">
          {project.name}
        </div>
        <p className="text-textDim text-sm mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] text-textFaint border border-border px-2 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="font-mono text-[13px] text-add bg-addDim inline-block px-2.5 py-1.5 rounded opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          + {project.metric}
        </span>

        {project.caseStudy && (
          <div className="mt-3.5">
            <button
              onClick={() => onDetailClick(project)}
              className="font-mono text-xs text-gold hover:underline"
            >
              Read case study →
            </button>
          </div>
        )}

        {(project.githubUrl || project.liveUrl) && (
          <div className="flex gap-4 mt-4 font-mono text-xs">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-textDim hover:text-gold transition-colors"
              >
                GitHub →
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-textDim hover:text-gold transition-colors"
              >
                Live demo →
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
