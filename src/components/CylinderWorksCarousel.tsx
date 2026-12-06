"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { AgentBlock } from "./AgenticBuilder";

interface CylinderWorksCarouselProps {
  onSelectProject: (project: Project) => void;
  onActiveProjectChange: (project: Project, index: number) => void;
  buildActive: boolean;
}

const COUNT = PROJECTS.length; // 6 projects
const STEP_DEG = 34;

function clampIndex(idx: number): number {
  return Math.max(0, Math.min(COUNT - 1, idx));
}

/**
 * 3D Tilted Cylinder Carousel with Physical Agentic Drag/Resize Construction:
 * - As you scroll into #works, individual agents physically drag the title, controls,
 *   3D cylinder stage, and bottom index strip into place with Figma handles & smart-guides.
 * - Viewport-safe height (`min(365px, 46vh)`) prevents any overlap on compact laptop screens.
 */
export function CylinderWorksCarousel({
  onSelectProject,
  onActiveProjectChange,
  buildActive,
}: CylinderWorksCarouselProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cylinderRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const scrollAngleRef = useRef(0);
  const manualOffsetRef = useRef(0);
  const curAngleRef = useRef(0);
  const lastActiveRef = useRef(0);
  const radiusRef = useRef(920);

  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const dragMoved = useRef(false);

  const onActiveChangeRef = useRef(onActiveProjectChange);
  useEffect(() => {
    onActiveChangeRef.current = onActiveProjectChange;
  }, [onActiveProjectChange]);

  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) radiusRef.current = 420;
      else if (w < 1024) radiusRef.current = 660;
      else radiusRef.current = 920;
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);

    let rafId = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);

      const sec = sectionRef.current;
      if (sec) {
        const rect = sec.getBoundingClientRect();
        const travel = Math.max(sec.offsetHeight - window.innerHeight, 1);
        const p = Math.max(0, Math.min(1, -rect.top / travel));
        scrollAngleRef.current = p * STEP_DEG * (COUNT - 1);
      }

      const rawTarget = scrollAngleRef.current + manualOffsetRef.current;
      const maxAngle = STEP_DEG * (COUNT - 1);
      const targetAngle = Math.max(0, Math.min(maxAngle, rawTarget));
      curAngleRef.current += (targetAngle - curAngleRef.current) * 0.085;

      const angle = curAngleRef.current;
      const radius = radiusRef.current;

      if (cylinderRef.current) {
        cylinderRef.current.style.transform = `translateZ(-${radius}px) rotateX(-5deg) rotateY(${-angle.toFixed(3)}deg)`;
      }

      let closestIdx = 0;
      let closestDist = 999;

      for (let i = 0; i < COUNT; i++) {
        const cardAngle = i * STEP_DEG;
        const rel = cardAngle - angle;
        const absRel = Math.abs(rel);

        if (absRel < closestDist) {
          closestDist = absRel;
          closestIdx = i;
        }

        const el = cardRefs.current[i];
        if (el) {
          el.style.transform = `rotateY(${cardAngle}deg) translateZ(${radius}px)`;
          const opacity = Math.max(0.08, 1 - Math.pow(absRel / 82, 1.45));
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(Math.round(200 - absRel));
          el.style.pointerEvents = absRel < 74 ? "auto" : "none";
        }
      }

      if (closestIdx !== lastActiveRef.current) {
        lastActiveRef.current = closestIdx;
        setActiveIndex(closestIdx);
        onActiveChangeRef.current(PROJECTS[closestIdx], closestIdx);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateRadius);
    };
  }, []);

  const rotateToIndex = (targetIdx: number) => {
    const clamped = clampIndex(targetIdx);
    manualOffsetRef.current = clamped * STEP_DEG - scrollAngleRef.current;
  };

  const stepBy = (dir: -1 | 1) => {
    const nextIdx = (activeIndex + dir + COUNT) % COUNT;
    rotateToIndex(nextIdx);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartOffset.current = manualOffsetRef.current;
    dragMoved.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) dragMoved.current = true;
    const rawTotal = scrollAngleRef.current + dragStartOffset.current - dx * 0.14;
    const clampedTotal = Math.max(0, Math.min(STEP_DEG * (COUNT - 1), rawTotal));
    manualOffsetRef.current = clampedTotal - scrollAngleRef.current;
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const curTotal = scrollAngleRef.current + manualOffsetRef.current;
    const snappedIdx = clampIndex(Math.round(curTotal / STEP_DEG));
    manualOffsetRef.current = snappedIdx * STEP_DEG - scrollAngleRef.current;
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative h-[280vh] w-full"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pb-6 pt-20">
        {/* Clean Editorial Header — Title & Controls physically dragged in by Type & Layout agents */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1320px] shrink-0 items-end justify-between gap-6 px-6 sm:px-10">
          <AgentBlock
            active={buildActive}
            delayMs={60}
            durationMs={880}
            agent="Type"
            color="#F4F4F5"
            mode="drag"
            fromX={-120}
            fromY={-22}
            fromRotate={-2}
            sizeTag="Works · Heading"
          >
            <p className="text-xs tracking-[0.18em] text-[#A89A9D] uppercase">
              Selected Works · {activeProject.index} / 0{COUNT}
            </p>
            <h2 className="mt-1 text-2xl font-normal tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl lg:text-5xl">
              Projects &amp;{" "}
              <span className="font-editorial italic text-[#F2CFCB]">
                Research
              </span>
            </h2>
          </AgentBlock>

          <AgentBlock
            active={buildActive}
            delayMs={220}
            durationMs={860}
            agent="Layout"
            color="#E5A49F"
            mode="drag"
            fromX={115}
            fromY={-24}
            fromRotate={2.5}
            sizeTag="Controls · 216 × 36"
          >
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="mr-1 hidden items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#070709]/85 px-3.5 py-1.5 text-xs text-[#E6C2BF] transition-colors hover:border-white/35 hover:text-white md:inline-flex"
              >
                Inspect details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Previous project"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-[#070709]/85 text-[#E4E4E7] transition-colors hover:border-white/40 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Next project"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-[#070709]/85 text-[#E4E4E7] transition-colors hover:border-white/40 hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </AgentBlock>
        </div>

        {/* 3D Tilted Cylinder Viewport — physically dragged/resized into place by Motion agent */}
        <AgentBlock
          active={buildActive}
          delayMs={320}
          durationMs={1020}
          agent="Motion"
          color="#C5B4E3"
          mode="resize"
          sizeTag="3D Cylinder · 6 Works"
          className="relative z-10 mx-auto my-2 flex min-h-0 w-full flex-1 items-center justify-center"
        >
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{ perspective: "1450px", perspectiveOrigin: "50% 45%" }}
          >
            <div
              ref={cylinderRef}
              className="relative flex h-[min(365px,46vh)] w-[min(470px,80vw)] items-center justify-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              {PROJECTS.map((project, idx) => {
                const isFront = idx === activeIndex;
                return (
                  <div
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onClick={() => {
                      if (dragMoved.current) return;
                      if (isFront) onSelectProject(project);
                      else rotateToIndex(idx);
                    }}
                    className="absolute inset-0 cursor-pointer"
                    style={{
                      backfaceVisibility: "hidden",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <article
                      className={`flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-[#0A090C]/95 shadow-[0_24px_65px_rgba(0,0,0,0.78)] transition-colors duration-300 ${
                        isFront
                          ? "border-white/[0.24]"
                          : "border-white/[0.09] hover:border-white/[0.18]"
                      }`}
                    >
                      {/* Realistic Browser Header */}
                      <div className="flex shrink-0 items-center justify-between border-b border-white/[0.07] bg-[#121014] px-3.5 py-2">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-white/[0.14]" />
                          <span className="h-2 w-2 rounded-full bg-white/[0.14]" />
                          <span className="h-2 w-2 rounded-full bg-white/[0.14]" />
                        </div>
                        <span className="font-mono-quiet truncate px-3 text-[10px] text-[#8E8689]">
                          {project.displayUrl}
                        </span>
                        <span className="font-mono-quiet text-[10px] text-[#B8A8AA]">
                          {project.index}
                        </span>
                      </div>

                      {/* Real Live Website Screenshot */}
                      <div className="relative min-h-0 flex-1 overflow-hidden bg-[#070709]">
                        <img
                          src={project.previewImage}
                          alt={`${project.title} preview`}
                          draggable={false}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>

                      {/* Card Caption Bar */}
                      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/[0.07] bg-[#0B0A0D] px-4 py-2.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="truncate text-sm font-medium tracking-[-0.015em] text-[#F5F5F7] sm:text-base">
                              {project.title}
                            </h3>
                            {project.metric && (
                              <span className="hidden font-mono-quiet text-[10px] text-[#E6C2BF] sm:inline">
                                · {project.metric}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-[#9C9497]">
                            {project.tagline}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium text-[#050506] transition-opacity hover:opacity-85"
                            >
                              Live
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} GitHub`}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.15] text-[#D4D4D8] transition-colors hover:border-white/40 hover:text-white"
                            >
                              <Github className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </AgentBlock>

        {/* Bottom Project Selector Strip — dragged in from left by Assets agent */}
        <div className="relative z-30 mx-auto w-full max-w-[1320px] shrink-0 px-6 pt-2 sm:px-10 sm:pr-48">
          <AgentBlock
            active={buildActive}
            delayMs={540}
            durationMs={880}
            agent="Assets"
            color="#E8C5B0"
            mode="drag"
            fromX={-140}
            fromY={36}
            fromRotate={-1.5}
            sizeTag="Index · 6 Projects"
            className="inline-block"
          >
            <div className="inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-full border border-white/[0.08] bg-[#070709]/85 px-5 py-2">
              {PROJECTS.map((p, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => rotateToIndex(idx)}
                    className={`relative pb-0.5 text-xs transition-colors ${
                      active
                        ? "font-medium text-[#F5F5F7]"
                        : "text-[#8A8285] hover:text-[#D4CFD1]"
                    }`}
                  >
                    <span className="mr-1.5 font-mono-quiet text-[10px] opacity-65">
                      {p.index}
                    </span>
                    {p.title}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#F2CFCB]" />
                    )}
                  </button>
                );
              })}
            </div>
          </AgentBlock>
        </div>
      </div>
    </section>
  );
}
