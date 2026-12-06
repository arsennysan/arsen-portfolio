"use client";

import { AgentBlock } from "./AgenticBuilder";

interface BrainDiveHeroProps {
  heroDive: number;
  buildActive: boolean;
}

export function BrainDiveHero({ heroDive, buildActive }: BrainDiveHeroProps) {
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
          style={{ opacity: buildActive ? introOpacity : 0 }}
        />

        {/* Layer 1: Hero elements physically dragged & resized into place by agent cursors */}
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
              <AgentBlock
                active={buildActive}
                delayMs={260}
                durationMs={950}
                agent="Type"
                color="#F4F4F5"
                mode="resize"
                sizeTag="Display · 576 × 132"
              >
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
              </AgentBlock>

              <AgentBlock
                active={buildActive}
                delayMs={620}
                durationMs={920}
                agent="Copy"
                color="#A9D4C5"
                mode="drag"
                fromX={-110}
                fromY={34}
                fromRotate={-2.5}
                sizeTag="Bio · 448 × 72"
                className="mt-4 max-w-md"
              >
                <p className="text-sm leading-relaxed text-[#B8B0B2] sm:text-[15px]">
                  Building genomic web platforms, pan-cancer ML pipelines,
                  statistical visualization tools, and educational software.
                </p>
              </AgentBlock>
            </div>

            <AgentBlock
              active={buildActive}
              delayMs={900}
              durationMs={880}
              agent="Cortex"
              color="#E5A49F"
              mode="drag"
              fromX={125}
              fromY={32}
              fromRotate={2.4}
              sizeTag="CTA · 260 × 28"
            >
              <div className="flex items-center gap-6 text-xs text-[#9C9497]">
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
            </AgentBlock>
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
