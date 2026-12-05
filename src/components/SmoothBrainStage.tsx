"use client";

import { useEffect, useRef } from "react";

export interface BrainViewTarget {
  name: string;
  /** Pan offset in viewport percent (kept strictly inside safe bounds so edges never show) */
  tx: number;
  ty: number;
  /** Smooth HD zoom scale (1.18 - 1.42 for razor-sharp clarity with zero blur) */
  scale: number;
}

interface SmoothBrainStageProps {
  activeWorkTarget: BrainViewTarget;
  onStageUpdate?: (info: {
    heroDive: number;
    regionName: string;
    sectionIndex: number;
  }) => void;
}

const smoothstep = (e0: number, e1: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/**
 * Pure, zero-blur, zero-artifact dual-layer HD brain stage using exact Variant B (whole brain)
 * and Variant C (macro cortex) with natural pink color tone (#d9908c, mix-blend-mode: color)
 * and silky GPU-accelerated spring transitions across the entire page.
 */
export function SmoothBrainStage({
  activeWorkTarget,
  onStageUpdate,
}: SmoothBrainStageProps) {
  const outerWrapRef = useRef<HTMLDivElement>(null);
  const cortexWrapRef = useRef<HTMLDivElement>(null);
  const dimmerRef = useRef<HTMLDivElement>(null);

  const workTargetRef = useRef<BrainViewTarget>(activeWorkTarget);
  const onStageUpdateRef = useRef(onStageUpdate);

  useEffect(() => {
    workTargetRef.current = activeWorkTarget;
  }, [activeWorkTarget]);

  useEffect(() => {
    onStageUpdateRef.current = onStageUpdate;
  }, [onStageUpdate]);

  useEffect(() => {
    // Smoothed animation state (silky damped interpolation)
    let curOuterScale = 1.0;
    let curOuterX = 0;
    let curOuterY = 0;
    let curOuterOpacity = 1.0;

    let curCortexScale = 1.06;
    let curCortexX = 0;
    let curCortexY = 0;
    let curCortexOpacity = 0.0;

    let curDim = 0.0;
    let curHeroDive = 0.0;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    let lastEmit = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const startTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const elapsed = (now - startTime) * 0.001;
      const vh = window.innerHeight;

      const heroEl = document.getElementById("home");
      const worksEl = document.getElementById("works");
      const aboutEl = document.getElementById("about");
      const contactEl = document.getElementById("contact");

      let rawHeroDive = 0;
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        const travel = Math.max(heroEl.offsetHeight - vh, 1);
        rawHeroDive = Math.max(0, Math.min(1, -rect.top / travel));
      }
      curHeroDive += (rawHeroDive - curHeroDive) * 0.08;

      const worksTop = worksEl ? worksEl.getBoundingClientRect().top : vh * 2;
      const aboutTop = aboutEl ? aboutEl.getBoundingClientRect().top : vh * 4;
      const contactTop = contactEl ? contactEl.getBoundingClientRect().top : vh * 5;

      // Subtle living breathing motion
      const breath = Math.sin(elapsed * 0.65) * 0.008;

      // Smooth cursor micro-parallax
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.045;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.045;

      // Compute targets per chapter for seamless, ultra-smooth camera choreography
      let tOuterScale = 1.0;
      let tOuterX = 0;
      let tOuterY = 0;
      let tOuterOpacity = 1.0;

      let tCortexScale = 1.1;
      let tCortexX = 0;
      let tCortexY = 0;
      let tCortexOpacity = 0.0;

      let tDim = 0.0;
      let regionName = "Cerebral Hemispheres";
      let sectionIndex = 0;

      if (contactTop < vh * 0.72) {
        // ACT IV — Contact: Smooth pull-back emergence back to whole brain B
        sectionIndex = 3;
        regionName = "Whole Brain";
        tOuterScale = 1.02;
        tOuterX = 0;
        tOuterY = -1.5;
        tOuterOpacity = 1.0;

        tCortexScale = 1.08;
        tCortexX = 0;
        tCortexY = 0;
        tCortexOpacity = 0.0;

        tDim = 0.24;
      } else if (aboutTop < vh * 0.62) {
        // ACT III — About: Smooth glide into deep cortical fold inside C
        sectionIndex = 2;
        regionName = "Deep Sulcus";
        tOuterScale = 2.0;
        tOuterOpacity = 0.0;

        tCortexScale = 1.36;
        tCortexX = 5.5;
        tCortexY = -5.5;
        tCortexOpacity = 1.0;

        tDim = 0.56;
      } else if (worksTop < vh * 0.62) {
        // ACT II — Works: Silky camera glides across cortical regions inside C
        sectionIndex = 1;
        const wt = workTargetRef.current;
        regionName = wt.name;

        tOuterScale = 2.0;
        tOuterOpacity = 0.0;

        tCortexScale = wt.scale;
        tCortexX = wt.tx;
        tCortexY = wt.ty;
        tCortexOpacity = 1.0;

        tDim = 0.54;
      } else {
        // ACT I — Hero: Smooth zoom into whole brain B -> seamless cross-dissolve into macro cortex C
        sectionIndex = 0;
        const zoomP = smoothstep(0.02, 0.96, curHeroDive);
        const crossP = smoothstep(0.28, 0.76, curHeroDive);

        // Layer B smoothly zooms in toward the central cortex while fading seamlessly out
        tOuterScale = 1.0 + zoomP * 1.1;
        tOuterX = -zoomP * 1.5;
        tOuterY = zoomP * 1.2;
        tOuterOpacity = 1.0 - crossP;

        // Layer C rises smoothly at matching forward zoom speed for a single continuous lens motion
        tCortexScale = 1.02 + zoomP * 0.28;
        tCortexX = 0;
        tCortexY = 0;
        tCortexOpacity = crossP;

        tDim = smoothstep(0.62, 1.0, curHeroDive) * 0.42;
        regionName =
          curHeroDive < 0.34
            ? "Cerebral Hemispheres"
            : curHeroDive < 0.75
              ? "Entering Cortex"
              : "Cortical Folds";
      }

      // Silky damped interpolation (ultra-smooth camera inertia, zero sudden jumps)
      const camEase = sectionIndex === 1 ? 0.042 : 0.055;
      const fadeEase = 0.06;

      curOuterScale += (tOuterScale - curOuterScale) * camEase;
      curOuterX += (tOuterX - curOuterX) * camEase;
      curOuterY += (tOuterY - curOuterY) * camEase;
      curOuterOpacity += (tOuterOpacity - curOuterOpacity) * fadeEase;

      curCortexScale += (tCortexScale - curCortexScale) * camEase;
      curCortexX += (tCortexX - curCortexX) * camEase;
      curCortexY += (tCortexY - curCortexY) * camEase;
      curCortexOpacity += (tCortexOpacity - curCortexOpacity) * fadeEase;

      curDim += (tDim - curDim) * 0.06;

      // Apply pure GPU transforms directly to DOM (zero React re-renders per frame!)
      if (outerWrapRef.current) {
        const px = curOuterX - smoothMouseX * 1.1;
        const py = curOuterY - smoothMouseY * 0.8;
        const s = curOuterScale + breath;
        outerWrapRef.current.style.opacity = curOuterOpacity.toFixed(4);
        outerWrapRef.current.style.transform = `translate3d(${px.toFixed(3)}%, ${py.toFixed(3)}%, 0) scale(${s.toFixed(4)})`;
      }

      if (cortexWrapRef.current) {
        const px = curCortexX - smoothMouseX * 1.4;
        const py = curCortexY - smoothMouseY * 1.0;
        const s = curCortexScale + breath * 0.7;
        cortexWrapRef.current.style.opacity = curCortexOpacity.toFixed(4);
        cortexWrapRef.current.style.transform = `translate3d(${px.toFixed(3)}%, ${py.toFixed(3)}%, 0) scale(${s.toFixed(4)})`;
      }

      if (dimmerRef.current) {
        dimmerRef.current.style.opacity = curDim.toFixed(4);
      }

      if (onStageUpdateRef.current && elapsed - lastEmit > 0.04) {
        lastEmit = elapsed;
        onStageUpdateRef.current({
          heroDive: curHeroDive,
          regionName,
          sectionIndex,
        });
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050506]"
      aria-hidden="true"
    >
      {/* Layer B: Whole Studio Brain (exact natural pink tone, zero blur) */}
      <div
        ref={outerWrapRef}
        className="absolute inset-0 will-change-transform"
        style={{ opacity: 1 }}
      >
        <img
          src="/brain/brain-outer.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "#d9908c", mixBlendMode: "color" }}
        />
      </div>

      {/* Layer C: Macro Cerebral Cortex (exact natural pink tone, zero blur) */}
      <div
        ref={cortexWrapRef}
        className="absolute inset-0 will-change-transform"
        style={{ opacity: 0 }}
      >
        <img
          src="/brain/brain-cortex.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "#d9908c", mixBlendMode: "color" }}
        />
      </div>

      {/* Smooth dark contrast dimmer (keeps text and project screenshots razor-sharp) */}
      <div
        ref={dimmerRef}
        className="absolute inset-0 bg-[#050506]"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
