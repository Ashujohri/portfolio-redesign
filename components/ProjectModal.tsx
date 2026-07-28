"use client";

import Image from "next/image";
import { Project } from "@/lib/data";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[300] bg-black/80 flex items-center justify-center p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="max-w-2xl w-full max-h-[85vh] overflow-y-auto bg-surface border border-border rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-border sticky top-0 bg-surface z-10">
          <span className="font-mono text-sm text-heading">{project.name}</span>
          <button
            onClick={onClose}
            className="text-textFaint hover:text-text font-mono"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {project.image && (
          <div className="relative w-full aspect-video border-b border-border">
            <Image src={project.image} alt={`${project.name} full screenshot`} fill className="object-contain" />
          </div>
        )}

        {project.caseStudy && (
          <div className="p-6 space-y-5">
            <div>
              <div className="font-mono text-xs text-del uppercase tracking-wide mb-1.5">Problem</div>
              <p className="text-textDim text-[14.5px]">{project.caseStudy.problem}</p>
            </div>
            <div>
              <div className="font-mono text-xs text-gold uppercase tracking-wide mb-1.5">Approach</div>
              <p className="text-textDim text-[14.5px]">{project.caseStudy.approach}</p>
            </div>
            <div>
              <div className="font-mono text-xs text-add uppercase tracking-wide mb-1.5">Result</div>
              <p className="text-textDim text-[14.5px]">{project.caseStudy.result}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
