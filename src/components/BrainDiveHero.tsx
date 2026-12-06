"use client";

import type { BuildStep } from "./AgenticHeroBuild";

interface BrainDiveHeroProps {
  heroDive: number;
  buildStep: BuildStep;
}

const STEP_ORDER: Record<BuildStep, number> = {
  idle: 0,
  nav: 1,
  headline: 2,
  subcopy: 3,
  actions: 4,
  hero_done: 5,
};

export function BrainDiveHero({ heroDive, buildStep }: BrainDiveHeroProps) {
  const rank = STEP_ORDER[buildStep];
  const showHeadline = rank >= 2;
  const headlineSelected = buildStep === "headline";
  const showSubcopy = rank >= 3;
  const subcopySelected = buildStep === "subcopy";
  const showActions = rank >= 4;
  const actionsSelected = buildStep === "actions";

  const introOpacity = Math.max(0, 1 - heroDive * 3.1);
  const cortexTextOpacity =
    heroDive > 0.28 && heroDive < 0.82
      ? Math.sin(((heroDive - 0.28) / 0.54) * Math.PI)
      : 0;

  return (
    <section id="home" className="relative h-[220vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle bottom scrim ONLY behind Hero intro text — fades out completely before unsticking */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050506]/85 via-[#050506]/40 to-transparent transition-opacity duration-500"
          style={{ opacity: showHeadline ? introOpacity : 0 }}
        />

        {/* Layer 1: Hero Typography assembled step-by-step during Agentic Build */}
        <div
          className="relative z-10 mx-auto flex h-full max-w-[1320px] flex-col justify-end px-6 pb-14 sm:px-10 sm:pb-16"
          style={{
            opacity: introOpacity,
            transform: `translateY(${heroDive * -44}px)`,
            pointerEvents: introOpacity < 0.1 ? "none" : "auto",
          }}
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              {/* Headline block built by Agent 02 (Type) */}
              <div
                className={`relative rounded-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showHeadline
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                } ${
                  headlineSelected
                    ? "outline outline-1 outline-dashed outline-[#E5A49F]/70 outline-offset-8"
                    : "outline-none"
                }`}
              >
                {headlineSelected && (
                  <span className="pointer-events-none absolute -top-7 left-0 rounded bg-[#E5A49F] px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506]">
                    Hero / Display · 576 × 132
                  </span>
                )}
                <p className="mb-3 text-xs tracking-[0.18em] text-[#A89A9D] uppercase">
                  Arsen — Bioinformatics &amp; Software
                </p>
                <h1 className="text-4xl font-normal leading-[1.06] tracking-[-0.035em] text-[#F5F5F7] sm:text-6xl">
                  Tools for biology,{" "}
                  <span className="font-editorial italic text-[#F4D9D7]">
                    cognition
                  </span>{" "}
                  and research.
                </h1>
              </div>

              {/* Subcopy built by Agent 02/03 */}
              <div
                className={`relative mt-4 max-w-md rounded-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showSubcopy
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                } ${
                  subcopySelected
                    ? "outline outline-1 outline-dashed outline-white/45 outline-offset-6"
                    : "outline-none"
                }`}
              >
                {subcopySelected && (
                  <span className="pointer-events-none absolute -top-6 left-0 rounded bg-[#E4E4E7] px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506]">
                    Bio / Copy
                  </span>
                )}
                <p className="text-sm leading-relaxed text-[#B8B0B2] sm:text-[15px]">
                  Building genomic web platforms, pan-cancer ML pipelines,
                  statistical visualization tools, and educational software.
                </p>
              </div>
            </div>

            {/* Bottom-right actions built by Agent 03 (Cortex) */}
            <div
              className={`relative flex items-center gap-6 rounded-md text-xs text-[#9C9497] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                showActions
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              } ${
                actionsSelected
                  ? "outline outline-1 outline-dashed outline-[#C9A29E]/75 outline-offset-6"
                  : "outline-none"
              }`}
            >
              {actionsSelected && (
                <span className="pointer-events-none absolute -top-6 right-0 rounded bg-[#C9A29E] px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506]">
                  CTA / Scroll
                </span>
              )}
              <a
                href="#works"
                className="inline-flex items-center gap-2 border-b border-white/25 pb-1 text-[#F5F5F7] transition-colors hover:border-white"
              >
                Selected works (6)
              </a>
              <span className="hidden items-center gap-2 sm:inline-flex">
                <span className="inline-block h-4 w-px bg-white/25" />
                Scroll to enter
              </span>
            </div>
          </div>
        </div>

        {/* Layer 2: Inside the Living Cortex — quiet single-line beat as the camera dives */}
        <div
          aria-hidden={cortexTextOpacity < 0.05}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 text-center"
          style={{
            opacity: cortexTextOpacity,
            transform: `scale(${0.96 + cortexTextOpacity * 0.04})`,
          }}
        >
          <div className="max-w-2xl">
            <p className="text-2xl font-light leading-snug tracking-[-0.025em] text-[#F7F3F3] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-4xl">
              From cortical folds and gene expression{" "}
              <span className="font-editorial italic text-[#F2CFCB]">
                to living interfaces.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
