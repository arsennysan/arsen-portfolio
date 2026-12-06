"use client";

import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { ArrowUpRight, Check, Copy, RotateCcw } from "lucide-react";
import { CAPABILITIES, PROJECTS, type Project } from "@/data/projects";
import { SmoothBrainStage } from "./SmoothBrainStage";
import { ClipPathIntroReveal } from "./ClipPathIntroReveal";
import { AgentBlock, AgentSwarmCoordinator } from "./AgenticBuilder";
import { BrainDiveHero } from "./BrainDiveHero";
import { CylinderWorksCarousel } from "./CylinderWorksCarousel";
import { ProjectModal } from "./ProjectModal";

export function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeWork, setActiveWork] = useState<Project>(PROJECTS[0]);
  const [copied, setCopied] = useState(false);

  // Scroll-driven Agentic Build progression:
  // Clip-Path Reveal -> Hero blocks built -> scroll to Works (built) -> About (built) -> Contact (built & agents retire!)
  const [introKey, setIntroKey] = useState(0);
  const [revealDone, setRevealDone] = useState(false);
  const [worksActive, setWorksActive] = useState(false);
  const [aboutActive, setAboutActive] = useState(false);
  const [contactActive, setContactActive] = useState(false);
  const [contactFinished, setContactFinished] = useState(false);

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

  const handleActiveWorkChange = useCallback((project: Project) => {
    setActiveWork(project);
  }, []);

  // Unlock each section's physical drag/resize construction as the user scrolls down!
  useEffect(() => {
    if (!revealDone) return;
    if (stageInfo.sectionIndex >= 1 && !worksActive) setWorksActive(true);
    if (stageInfo.sectionIndex >= 2 && !aboutActive) setAboutActive(true);
    if (stageInfo.sectionIndex >= 3 && !contactActive) setContactActive(true);
  }, [revealDone, stageInfo.sectionIndex, worksActive, aboutActive, contactActive]);

  // Retire roaming agents cleanly right after Contact finishes snapping into place
  useEffect(() => {
    if (!contactActive || contactFinished) return;
    const t = window.setTimeout(() => setContactFinished(true), 2100);
    return () => window.clearTimeout(t);
  }, [contactActive, contactFinished]);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setRevealDone(false);
    setWorksActive(false);
    setAboutActive(false);
    setContactActive(false);
    setContactFinished(false);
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

  const CAP_DRAGS: {
    agent: string;
    color: string;
    fromX: number;
    fromY: number;
    fromRotate: number;
    tag: string;
  }[] = [
    { agent: "Cortex", color: "#E5A49F", fromX: -85, fromY: 95, fromRotate: -3, tag: "Col 01 · Bio" },
    { agent: "Layout", color: "#F4F4F5", fromX: 0, fromY: 115, fromRotate: 2.2, tag: "Col 02 · Eng" },
    { agent: "Assets", color: "#E8C5B0", fromX: 85, fromY: 95, fromRotate: 3, tag: "Col 03 · AI" },
  ];

  return (
    <div className="relative min-h-screen bg-[#050506] text-[#F5F5F7]">
      {/* 1. Opening Clip-Path Aperture Reveal -> unveils the Brain Homepage */}
      <ClipPathIntroReveal
        key={`reveal-${introKey}`}
        onRevealComplete={handleRevealComplete}
      />

      {/* 2. Roaming Helper Agents + Live Marquee Wireframe Drawer until Contact finishes */}
      <AgentSwarmCoordinator
        key={`swarm-${introKey}`}
        active={revealDone}
        sectionIndex={stageInfo.sectionIndex}
        contactFinished={contactFinished}
      />

      {/* Smooth Dual-Layer HD Studio Brain (Variant B -> Variant C, natural pink, zero blur) */}
      <SmoothBrainStage
        activeWorkTarget={activeWork.brainTarget}
        onStageUpdate={handleStageUpdate}
      />

      {/* Header physically dragged in from top by Layout agent */}
      <div className="fixed inset-x-0 top-0 z-30">
        <AgentBlock
          key={`hdr-${introKey}`}
          active={revealDone}
          delayMs={50}
          durationMs={820}
          agent="Layout"
          color="#E5A49F"
          mode="drag"
          fromX={0}
          fromY={-68}
          fromRotate={0}
          sizeTag="Header · 1320 × 64"
        >
          <header className="border-b border-white/[0.07] bg-[#050506]/85">
            <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 sm:px-10">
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
        </AgentBlock>
      </div>

      {/* Quiet Anatomical Region Indicator */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 right-6 z-20 hidden items-center gap-2 rounded-full border border-white/[0.1] bg-[#070709]/90 px-3.5 py-1.5 text-[11px] text-[#C8B9BC] transition-all duration-500 sm:inline-flex ${
          revealDone ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#DFBAB3]" />
        <span>{stageInfo.regionName}</span>
      </div>

      <main className="relative z-10">
        {/* ACT I: Brain Hero — elements dragged & resized in by agents after Clip-Path Reveal */}
        <BrainDiveHero
          key={`hero-${introKey}`}
          heroDive={stageInfo.heroDive}
          buildActive={revealDone}
        />

        {/* ACT II: 3D Tilted Cylinder Carousel — dragged & resized in when scrolling into Works */}
        <CylinderWorksCarousel
          key={`works-${introKey}`}
          onSelectProject={setSelectedProject}
          onActiveProjectChange={handleActiveWorkChange}
          buildActive={worksActive}
        />

        {/* ACT III: About — Container resized, title/bio dragged, and all 3 columns individually dragged into grid! */}
        <section
          id="about"
          className="mx-auto max-w-[1320px] px-6 py-24 sm:px-10 sm:py-32"
        >
          <div className="rounded-2xl border border-white/[0.09] bg-[#070709]/84 p-8 sm:p-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <AgentBlock
                  key={`ab-title-${introKey}`}
                  active={aboutActive}
                  delayMs={80}
                  durationMs={900}
                  agent="Type"
                  color="#F4F4F5"
                  mode="drag"
                  fromX={-110}
                  fromY={28}
                  fromRotate={-2}
                  sizeTag="About · Headline"
                >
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
                </AgentBlock>
              </div>

              <div className="lg:col-span-7">
                <AgentBlock
                  key={`ab-bio-${introKey}`}
                  active={aboutActive}
                  delayMs={240}
                  durationMs={900}
                  agent="Copy"
                  color="#A9D4C5"
                  mode="drag"
                  fromX={95}
                  fromY={-32}
                  fromRotate={1.8}
                  sizeTag="Narrative · 640 × 112"
                >
                  <p className="max-w-2xl text-base leading-relaxed text-[#C4BCBE]">
                    I build scientific web applications, bioinformatics analysis
                    pipelines, and educational tools. My work spans aggregating
                    live genomic databases, training leakage-safe pan-cancer
                    classifiers on TCGA RNA-seq data, turning raw tables into
                    publication figures, and designing calm interfaces that make
                    complex systems legible.
                  </p>
                </AgentBlock>

                <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.09] pt-10 sm:grid-cols-3">
                  {CAPABILITIES.map((cap, idx) => {
                    const cfg = CAP_DRAGS[idx];
                    return (
                      <AgentBlock
                        key={`${cap.title}-${introKey}`}
                        active={aboutActive}
                        delayMs={420 + idx * 180}
                        durationMs={920}
                        agent={cfg.agent}
                        color={cfg.color}
                        mode="drag"
                        fromX={cfg.fromX}
                        fromY={cfg.fromY}
                        fromRotate={cfg.fromRotate}
                        sizeTag={cfg.tag}
                      >
                        <h3 className="text-sm font-medium text-[#F5F5F7]">
                          {cap.title}
                        </h3>
                        <ul className="mt-3.5 space-y-2 text-[13px] leading-relaxed text-[#A39B9E]">
                          {cap.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </AgentBlock>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT IV: Contact — headline resized + Email & GitHub buttons physically dragged into place! */}
        <footer
          id="contact"
          className="mx-auto flex min-h-[76vh] max-w-[1320px] flex-col justify-end px-6 pb-16 pt-24 sm:px-10"
        >
          <div className="rounded-2xl border border-white/[0.09] bg-[#070709]/84 p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <AgentBlock
                key={`ct-title-${introKey}`}
                active={contactActive}
                delayMs={80}
                durationMs={900}
                agent="Type"
                color="#F4F4F5"
                mode="resize"
                sizeTag="Contact · CTA"
              >
                <p className="text-xs tracking-[0.16em] text-[#A89A9D] uppercase">
                  Contact
                </p>
                <h2 className="mt-3 text-3xl font-normal tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
                  Let&apos;s talk about your next{" "}
                  <span className="font-editorial italic text-[#F2CFCB]">
                    project.
                  </span>
                </h2>
              </AgentBlock>

              <div className="flex flex-wrap items-center gap-3">
                <AgentBlock
                  key={`ct-email-${introKey}`}
                  active={contactActive}
                  delayMs={320}
                  durationMs={880}
                  agent="Copy"
                  color="#A9D4C5"
                  mode="drag"
                  fromX={125}
                  fromY={-30}
                  fromRotate={3}
                  sizeTag="Email Pill"
                >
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
                </AgentBlock>

                <AgentBlock
                  key={`ct-gh-${introKey}`}
                  active={contactActive}
                  delayMs={500}
                  durationMs={880}
                  agent="Motion"
                  color="#C5B4E3"
                  mode="drag"
                  fromX={95}
                  fromY={55}
                  fromRotate={-2.5}
                  sizeTag="GitHub Link"
                >
                  <a
                    href="https://github.com/arsennysan"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] px-5 py-3 text-sm text-[#E4E4E7] transition-colors hover:border-white/35"
                  >
                    GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </AgentBlock>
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
