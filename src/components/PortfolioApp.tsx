"use client";

import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { ArrowUpRight, Check, Copy, RotateCcw } from "lucide-react";
import { CAPABILITIES, PROJECTS, type Project } from "@/data/projects";
import { SmoothBrainStage } from "./SmoothBrainStage";
import { ClipPathIntroReveal } from "./ClipPathIntroReveal";
import {
  AgenticSwarmOverlay,
  type SectionBuildState,
} from "./AgenticHeroBuild";
import { BrainDiveHero } from "./BrainDiveHero";
import { CylinderWorksCarousel } from "./CylinderWorksCarousel";
import { ProjectModal } from "./ProjectModal";

const INITIAL_BUILD_STATE: SectionBuildState = {
  heroStep: "idle",
  worksBuilt: false,
  worksBuilding: false,
  aboutBuilt: false,
  aboutBuilding: false,
  contactBuilt: false,
  contactBuilding: false,
  allDone: false,
};

export function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeWork, setActiveWork] = useState<Project>(PROJECTS[0]);
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  // Intro & Full-Site Agent Swarm state
  const [introKey, setIntroKey] = useState(0);
  const [revealDone, setRevealDone] = useState(false);
  const [buildState, setBuildState] =
    useState<SectionBuildState>(INITIAL_BUILD_STATE);

  const [stageInfo, setStageInfo] = useState({
    heroDive: 0,
    regionName: "Cerebral Hemispheres",
    sectionIndex: 0,
  });

  const handleStageUpdate = useCallback(
    (info: { heroDive: number; regionName: string; sectionIndex: number }) => {
      setStageInfo(info);
    },
    []
  );

  const handleRevealComplete = useCallback(() => {
    setRevealDone(true);
  }, []);

  const handleActiveWorkChange = useCallback((project: Project, idx: number) => {
    setActiveWork(project);
    setActiveWorkIdx(idx);
  }, []);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setRevealDone(false);
    setBuildState(INITIAL_BUILD_STATE);
    setIntroKey((k) => k + 1);
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("arsennysan2004@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:arsennysan2004@gmail.com";
    }
  };

  const navVisible = buildState.heroStep !== "idle";
  const navSelected = buildState.heroStep === "nav";
  const badgeVisible =
    buildState.heroStep === "actions" || buildState.heroStep === "hero_done";

  return (
    <div className="relative min-h-screen bg-[#050506] text-[#F5F5F7]">
      {/* 1. Opening Clip-Path Aperture Reveal -> unveils the Brain Homepage */}
      <ClipPathIntroReveal
        key={`reveal-${introKey}`}
        onRevealComplete={handleRevealComplete}
      />

      {/* 2. 7-Cursor Full-Site Agent Swarm -> builds Hero, Works, About & Contact as you scroll */}
      <AgenticSwarmOverlay
        key={`swarm-${introKey}`}
        active={revealDone}
        sectionIndex={stageInfo.sectionIndex}
        activeProjectIndex={activeWorkIdx}
        onStateChange={setBuildState}
      />

      {/* Smooth Dual-Layer HD Studio Brain (Variant B -> Variant C, natural pink, zero blur) */}
      <SmoothBrainStage
        activeWorkTarget={activeWork.brainTarget}
        onStageUpdate={handleStageUpdate}
      />

      {/* Restrained Studio Header */}
      <header
        className={`fixed inset-x-0 top-0 z-30 border-b border-white/[0.07] bg-[#050506]/85 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          navVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-4 opacity-0"
        } ${
          navSelected
            ? "outline outline-1 outline-dashed outline-[#E5A49F]/70"
            : ""
        }`}
      >
        <div className="relative mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 sm:px-10">
          {navSelected && (
            <span className="pointer-events-none absolute -bottom-5 left-6 rounded bg-[#E5A49F] px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506] sm:left-10">
              Header / Nav · 1320 × 64
            </span>
          )}
          <a
            href="#home"
            className="text-[15px] font-medium tracking-[-0.02em] text-[#F5F5F7]"
          >
            Arsen
          </a>

          <nav
            aria-label="Primary"
            className="flex items-center gap-6 text-[13px] text-[#9C9497] sm:gap-8"
          >
            <a
              href="#works"
              className={`transition-colors hover:text-white ${
                stageInfo.sectionIndex === 1 ? "text-white" : ""
              }`}
            >
              Work
            </a>
            <a
              href="#about"
              className={`transition-colors hover:text-white ${
                stageInfo.sectionIndex === 2 ? "text-white" : ""
              }`}
            >
              About
            </a>
            <a
              href="https://github.com/arsennysan"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 transition-colors hover:text-white sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href="#contact"
              className={`transition-colors hover:text-white ${
                stageInfo.sectionIndex === 3
                  ? "text-white"
                  : "text-[#F5F5F7]"
              }`}
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Quiet Anatomical Region Indicator */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 right-6 z-20 hidden items-center gap-2 rounded-full border border-white/[0.1] bg-[#070709]/90 px-3.5 py-1.5 text-[11px] text-[#C8B9BC] transition-all duration-500 sm:inline-flex ${
          badgeVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#DFBAB3]" />
        <span>{stageInfo.regionName}</span>
      </div>

      <main className="relative z-10">
        {/* ACT I: Brain Hero & Smooth Zoom into Cerebral Cortex */}
        <BrainDiveHero
          heroDive={stageInfo.heroDive}
          buildStep={buildState.heroStep}
        />

        {/* ACT II: 3D Tilted Cylinder Carousel for Works */}
        <CylinderWorksCarousel
          onSelectProject={setSelectedProject}
          onActiveProjectChange={handleActiveWorkChange}
          isBuilding={buildState.worksBuilding}
          isBuilt={buildState.worksBuilt || buildState.allDone}
        />

        {/* ACT III: Deep Sulcus — About & Capabilities (assembled live by 7 agents!) */}
        <section
          id="about"
          className="mx-auto max-w-[1320px] px-6 py-24 sm:px-10 sm:py-32"
        >
          <div
            className={`relative rounded-2xl border bg-[#070709]/84 p-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-12 ${
              buildState.aboutBuilt || buildState.aboutBuilding || buildState.allDone
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-20"
            } ${
              buildState.aboutBuilding
                ? "border-[#E5A49F]/70 outline outline-1 outline-dashed outline-[#E5A49F]/55 outline-offset-6"
                : "border-white/[0.09]"
            }`}
          >
            {buildState.aboutBuilding && (
              <span className="pointer-events-none absolute -top-6 left-4 rounded bg-[#E5A49F] px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506]">
                About / Capabilities Grid
              </span>
            )}
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs tracking-[0.16em] text-[#A89A9D] uppercase">
                  About
                </p>
                <h2 className="mt-3 text-3xl font-normal leading-[1.15] tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
                  Working at the intersection of{" "}
                  <span className="font-editorial italic text-[#F2CFCB]">
                    life sciences
                  </span>{" "}
                  and software design.
                </h2>
              </div>

              <div className="lg:col-span-7">
                <p className="max-w-2xl text-base leading-relaxed text-[#C4BCBE]">
                  I build scientific web applications, bioinformatics analysis
                  pipelines, and educational tools. My work spans aggregating
                  live genomic databases, training leakage-safe pan-cancer
                  classifiers on TCGA RNA-seq data, turning raw tables into
                  publication figures, and designing calm interfaces that make
                  complex systems legible.
                </p>

                <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.09] pt-10 sm:grid-cols-3">
                  {CAPABILITIES.map((cap, idx) => (
                    <div
                      key={cap.title}
                      className={`rounded-lg transition-all duration-500 ${
                        buildState.aboutBuilding
                          ? "outline outline-1 outline-dashed outline-white/25 outline-offset-4"
                          : ""
                      }`}
                      style={{ transitionDelay: `${idx * 90}ms` }}
                    >
                      <h3 className="text-sm font-medium text-[#F5F5F7]">
                        {cap.title}
                      </h3>
                      <ul className="mt-3.5 space-y-2 text-[13px] leading-relaxed text-[#A39B9E]">
                        {cap.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT IV: Contact — final section assembled before the 7 agents retire! */}
        <footer
          id="contact"
          className="mx-auto flex min-h-[76vh] max-w-[1320px] flex-col justify-end px-6 pb-16 pt-24 sm:px-10"
        >
          <div
            className={`relative rounded-2xl border bg-[#070709]/84 p-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-12 ${
              buildState.contactBuilt || buildState.contactBuilding || buildState.allDone
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-20"
            } ${
              buildState.contactBuilding
                ? "border-[#E5A49F]/70 outline outline-1 outline-dashed outline-[#E5A49F]/55 outline-offset-6"
                : "border-white/[0.09]"
            }`}
          >
            {buildState.contactBuilding && (
              <span className="pointer-events-none absolute -top-6 left-4 rounded bg-[#A9D4C5] px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506]">
                Footer / Contact · Finalizing
              </span>
            )}
            <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#A89A9D] uppercase">
                  Contact
                </p>
                <h2 className="mt-3 text-3xl font-normal tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
                  Let&apos;s talk about your next{" "}
                  <span className="font-editorial italic text-[#F2CFCB]">
                    project.
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-3 text-sm font-medium text-[#050506] transition-opacity hover:opacity-85"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied email
                    </>
                  ) : (
                    <>
                      arsennysan2004@gmail.com
                      <Copy className="h-3.5 w-3.5 opacity-60" />
                    </>
                  )}
                </button>
                <a
                  href="https://github.com/arsennysan"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] px-5 py-3 text-sm text-[#E4E4E7] transition-colors hover:border-white/35"
                >
                  GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#837A7D] sm:flex-row sm:items-center">
              <span>© {new Date().getFullYear()} Arsen</span>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={handleReplayIntro}
                  className="inline-flex items-center gap-1.5 text-[#A39B9E] transition-colors hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  Replay intro
                </button>
                <span className="font-mono-quiet">github.com/arsennysan</span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
