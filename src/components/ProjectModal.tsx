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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/25 bg-black p-5 font-mono-quiet sm:p-7"
      >
        <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-3 text-xs">
          <div className="flex items-center gap-2 text-white/60">
            <span className="bg-white px-1.5 py-0.5 font-semibold text-black">
              {project.index}
            </span>
            <span>~/works/{project.id}</span>
            <span className="text-white/30">·</span>
            <span>{project.commitHash}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-7 w-7 items-center justify-center border border-white/20 text-white/70 transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-semibold text-white sm:text-2xl">
            {project.title}
          </h2>
          <span className="text-xs text-white/50">
            [{project.categoryLabel}] · {project.year}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-white/65">{project.tagline}</p>

        {/* Real Project Screenshot in full crisp color */}
        <div className="mt-5 overflow-hidden border border-white/20 bg-black">
          <img
            src={project.previewImage}
            alt={`${project.title} screenshot`}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </div>

        <p className="mt-5 text-xs leading-relaxed text-white/80 sm:text-[13px]">
          {project.description}
        </p>

        <div className="mt-5 border-t border-white/15 pt-4">
          <p className="text-[10px] tracking-[0.18em] text-white/45 uppercase">
            $ cat highlights.txt
          </p>
          <ul className="mt-2.5 space-y-1.5 text-xs text-white/75">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-white/40">&gt;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-white/15 px-2 py-0.5 text-[10px] text-white/65"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/15 pt-4 text-xs">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-white px-4 py-2 font-semibold text-black transition-opacity hover:opacity-85"
            >
              open live site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-2 text-white/85 transition-colors hover:border-white hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              github source
            </a>
          )}
          <span className="ml-auto text-[10px] text-white/40">[esc] close</span>
        </div>
      </div>
    </div>
  );
}
