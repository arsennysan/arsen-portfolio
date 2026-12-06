"use client";

import { useEffect, useState } from "react";

interface ClipPathIntroRevealProps {
  onRevealComplete: () => void;
}

/**
 * Editorial Clip-Path Reveal (inspired by high-craft studio apertures):
 * - Starts with a crisp off-white gallery canvas hiding the dark Brain Homepage underneath,
 *   except for a razor-thin vertical slit showing the real pink brain in the center.
 * - Phase 1: Slit widens into a framed vertical portrait window while flanking editorial words
 *   ("Arsen" / "Cognition" / "Biology" / "Software") drift gracefully outward.
 * - Phase 2: The aperture expands smoothly to 100% fullscreen, unveiling the Brain Hero cleanly.
 */
export function ClipPathIntroReveal({
  onRevealComplete,
}: ClipPathIntroRevealProps) {
  // 0 = thin vertical line, 1 = framed vertical aperture, 2 = full-screen open, 3 = unmounted
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    // Prevent scroll during the 2.3s opening reveal
    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setPhase(1), 160);
    const t2 = window.setTimeout(() => setPhase(2), 1350);
    const t3 = window.setTimeout(() => {
      document.body.style.overflow = "";
      setPhase(3);
      onRevealComplete();
    }, 2350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      document.body.style.overflow = "";
    };
  }, [onRevealComplete]);

  if (phase === 3) return null;

  // Compute aperture window dimensions in % of viewport
  // Instead of clipping the whole homepage (which can break fixed children), we build an
  // exact inverse 4-panel frame + SVG/mask aperture or an SVG evenodd clip-path cutout!
  // Using an SVG <mask> / clip-path polygon with evenodd lets the REAL live Brain Hero underneath
  // shine straight through the growing rounded window with 60 FPS GPU perfection!
  const slitWidth = phase === 0 ? 4 : phase === 1 ? 300 : 2600;
  const slitHeight = phase === 0 ? 520 : phase === 1 ? 560 : 2200;
  const slitRadius = phase === 2 ? 0 : 12;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden select-none"
      style={{
        pointerEvents: phase >= 2 ? "none" : "auto",
      }}
      aria-hidden="true"
    >
      {/* Crisp off-white gallery sheet with a real transparent center window cut out via CSS box-shadow! */}
      {/* A centered box with a massive 100vmax solid #F4F3F0 spread shadow creates a razor-sharp
          hardware-accelerated rounded cutout window directly revealing the real Brain page underneath! */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          style={{
            width: `${slitWidth}px`,
            height: `${slitHeight}px`,
            borderRadius: `${slitRadius}px`,
            boxShadow: "0 0 0 120vmax #F3F2EE",
            transition:
              phase === 1
                ? "width 1.05s cubic-bezier(0.22, 1, 0.36, 1), height 1.05s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.8s ease"
                : "width 0.95s cubic-bezier(0.76, 0, 0.24, 1), height 0.95s cubic-bezier(0.76, 0, 0.24, 1), border-radius 0.7s ease",
          }}
        />
      </div>

      {/* Flanking Editorial Typography on the White Reveal Sheet */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-between px-8 text-[#0A0A0C] sm:px-16 md:px-24"
        style={{
          opacity: phase === 2 ? 0 : 1,
          transition: "opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Left editorial words */}
        <div
          className="flex flex-col items-start gap-8 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform:
              phase === 0
                ? "translateX(8vw)"
                : phase === 1
                  ? "translateX(0)"
                  : "translateX(-12vw)",
          }}
        >
          <span className="font-mono-quiet text-[10px] tracking-[0.22em] text-[#0A0A0C]/45 uppercase">
            EST. 2026
          </span>
          <span className="font-editorial text-4xl tracking-[-0.02em] sm:text-6xl">
            Biology
          </span>
          <span className="font-editorial italic text-3xl text-[#0A0A0C]/70 sm:text-5xl">
            &amp; Cognition
          </span>
        </div>

        {/* Right editorial words */}
        <div
          className="flex flex-col items-end gap-8 text-right transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform:
              phase === 0
                ? "translateX(-8vw)"
                : phase === 1
                  ? "translateX(0)"
                  : "translateX(12vw)",
          }}
        >
          <span className="font-mono-quiet text-[10px] tracking-[0.22em] text-[#0A0A0C]/45 uppercase">
            ARSEN // PORTFOLIO
          </span>
          <span className="font-editorial text-4xl tracking-[-0.02em] sm:text-6xl">
            Interfaces
          </span>
          <span className="font-editorial italic text-3xl text-[#0A0A0C]/70 sm:text-5xl">
            for Science
          </span>
        </div>
      </div>

      {/* Subtle corner coordinates on the reveal sheet */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-7 flex items-center justify-between px-8 font-mono-quiet text-[10px] tracking-[0.2em] text-[#0A0A0C]/40 sm:px-16"
        style={{
          opacity: phase === 2 ? 0 : 1,
          transition: "opacity 0.35s ease",
        }}
      >
        <span>51.1694° N, 71.4491° E</span>
        <span>00 / 06</span>
      </div>
    </div>
  );
}
