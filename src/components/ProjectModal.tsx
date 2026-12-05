"use client";

import { useEffect } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#0B0B0E] p-6 shadow-2xl sm:p-8"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] text-[#8E8E93] transition-colors hover:border-white/30 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 text-xs text-[#8E8E93]">
          <span className="font-mono-quiet">{project.index}</span>
          <span>·</span>
          <span>{project.categoryLabel}</span>
          <span>·</span>
          <span className="font-mono-quiet">{project.year}</span>
        </div>

        <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#F5F5F7]">
          {project.title}
        </h2>
        <p className="mt-1.5 text-sm text-[#A1A1AA]">{project.tagline}</p>

        {/* Real Project Screenshot */}
        <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.09] bg-[#070709]">
          <img
            src={project.previewImage}
            alt={`${project.title} screenshot`}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]">
          {project.description}
        </p>

        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <p className="text-xs tracking-[0.14em] text-[#6E6E73] uppercase">
            Highlights
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#B4B4BA]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/50" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 font-mono-quiet text-xs text-[#6E6E73]">
          {project.stack.join("  /  ")}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-xs font-medium text-[#050506] transition-opacity hover:opacity-85"
            >
              Visit live site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.15] px-5 py-2.5 text-xs text-[#E4E4E7] transition-colors hover:border-white/35"
            >
              <Github className="h-3.5 w-3.5" />
              View source on GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
