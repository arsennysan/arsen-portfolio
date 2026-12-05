"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Github, LayoutGrid, List } from "lucide-react";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/projects";

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bioinformatics", label: "Bioinformatics" },
  { id: "ai-edtech", label: "AI & Education" },
];

interface RealWorksShowcaseProps {
  onSelectProject: (project: Project) => void;
  onActiveProjectChange: (project: Project) => void;
}

function PreviewWindow({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0A0C] shadow-[0_24px_70px_rgba(0,0,0,0.7)] transition-colors duration-300 hover:border-white/[0.24]"
    >
      {/* Minimal Realistic Browser Bar */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#121013]/95 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
        </div>
        <span className="font-mono-quiet truncate px-3 text-[11px] text-[#8A8285]">
          {project.displayUrl}
        </span>
        <span className="text-[#8A8285] transition-colors group-hover:text-white">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Real Captured Screenshot */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080709]">
        <img
          key={project.id}
          src={project.previewImage}
          alt={`${project.title} preview`}
          className="animate-preview-reveal h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.04]" />
      </div>
    </div>
  );
}

export function RealWorksShowcase({
  onSelectProject,
  onActiveProjectChange,
}: RealWorksShowcaseProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [viewMode, setViewMode] = useState<"index" | "gallery">("index");
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  const filtered = useMemo(() => {
    if (category === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const activeProject = useMemo(() => {
    return filtered.find((p) => p.id === activeId) ?? filtered[0] ?? PROJECTS[0];
  }, [filtered, activeId]);

  const handleActivate = (project: Project) => {
    setActiveId(project.id);
    onActiveProjectChange(project);
  };

  const handleCategory = (next: ProjectCategory) => {
    setCategory(next);
    const list =
      next === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === next);
    if (list[0]) {
      handleActivate(list[0]);
    }
  };

  return (
    <section
      id="works"
      className="relative mx-auto max-w-[1320px] px-6 py-24 sm:px-10 sm:py-32"
    >
      {/* Clean Header & Controls */}
      <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.1] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs tracking-[0.16em] text-[#A89A9D] uppercase">
            Selected Works
          </p>
          <h2 className="mt-2.5 text-3xl font-normal tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
            Projects &amp;{" "}
            <span className="font-editorial italic text-[#F2CFCB]">
              Research
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 md:justify-end">
          {/* Understated Category Tabs */}
          <div className="flex items-center gap-5 text-sm">
            {CATEGORIES.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategory(tab.id)}
                  className={`relative pb-1.5 transition-colors ${
                    active
                      ? "text-[#F5F5F7]"
                      : "text-[#8C8386] hover:text-[#D8CFD1]"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-px bg-[#F2CFCB]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Index / Gallery Switch */}
          <div className="flex items-center rounded-lg border border-white/[0.1] bg-[#0B0A0C]/90 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-label="Index view"
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                viewMode === "index"
                  ? "bg-white/[0.12] text-white"
                  : "text-[#8C8386] hover:text-white"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Index
            </button>
            <button
              type="button"
              onClick={() => setViewMode("gallery")}
              aria-label="Gallery view"
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                viewMode === "gallery"
                  ? "bg-white/[0.12] text-white"
                  : "text-[#8C8386] hover:text-white"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Gallery
            </button>
          </div>
        </div>
      </div>

      {/* INDEX MODE: Clean Editorial List + Sticky Real Screenshot Preview */}
      {viewMode === "index" ? (
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Minimal Typographic List (hovering flies the real 3D camera inside the brain!) */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#070709]/84 px-5 py-1 lg:col-span-5">
            {filtered.map((project) => {
              const isActive = activeProject.id === project.id;
              return (
                <div
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => handleActivate(project)}
                  onFocus={() => handleActivate(project)}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className={`group flex cursor-pointer items-baseline justify-between gap-4 border-b border-white/[0.08] py-5 last:border-b-0 transition-all duration-300 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-55 hover:opacity-95"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-quiet text-xs text-[#8C8386]">
                      {project.index}
                    </span>
                    <div>
                      <h3
                        className={`text-lg font-medium tracking-[-0.015em] transition-transform duration-300 sm:text-xl ${
                          isActive
                            ? "translate-x-1 text-[#F5F5F7]"
                            : "text-[#D4D4D8]"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A39B9E] sm:text-[13px]">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="block font-mono-quiet text-[11px] text-[#B8A8AA]">
                      {project.metric ?? project.year}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[#8E8285]">
                      {project.brainTarget.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Real Product Preview Showcase */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <PreviewWindow
              project={activeProject}
              onClick={() => onSelectProject(activeProject)}
            />

            {/* Clean Editorial Metadata Bar Beneath Preview */}
            <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#070709]/84 p-5">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div className="max-w-lg">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#A39B9E]">
                    <span>{activeProject.categoryLabel}</span>
                    <span>·</span>
                    <span className="font-mono-quiet">{activeProject.year}</span>
                    <span>·</span>
                    <span className="text-[#E6C2BF]">
                      {activeProject.brainTarget.name}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C4BCBE]">
                    {activeProject.description}
                  </p>
                  <p className="mt-3 font-mono-quiet text-[11px] text-[#837A7D]">
                    {activeProject.stack.join("  /  ")}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#050506] transition-opacity hover:opacity-85"
                    >
                      Visit site
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] px-4 py-2 text-xs text-[#E4E4E7] transition-colors hover:border-white/35 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* GALLERY MODE: 2-Column Visual Showcase (hovering any card leaps camera to its brain region!) */
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              onMouseEnter={() => handleActivate(project)}
              className="flex flex-col"
            >
              <PreviewWindow
                project={project}
                onClick={() => onSelectProject(project)}
              />
              <div className="mt-4 flex items-start justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#070709]/84 px-4 py-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-quiet text-xs text-[#8C8386]">
                      {project.index}
                    </span>
                    <h3
                      onClick={() => onSelectProject(project)}
                      className="cursor-pointer text-lg font-medium tracking-[-0.015em] text-[#F5F5F7] hover:underline"
                    >
                      {project.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-[#A39B9E]">
                    {project.tagline}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 pt-0.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#E4E4E7] transition-colors hover:text-white"
                    >
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="text-[#8C8386] transition-colors hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
