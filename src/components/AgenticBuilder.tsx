"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface AgentSpec {
  id: string;
  label: string;
  color: string;
  /** Spring follow speed (higher = tighter to user mouse, lower = silky trailing flock) */
  ease: number;
  /** Base formation offset relative to mouse (px) */
  offsetX: number;
  offsetY: number;
  /** Subtle organic drift frequency & amplitude when mouse pauses */
  driftSpeed: number;
  driftAmp: number;
  phase: number;
}

const SWARM_AGENTS: AgentSpec[] = [
  { id: "layout", label: "Layout", color: "#E5A49F", ease: 0.17, offsetX: 34, offsetY: 26, driftSpeed: 1.5, driftAmp: 7, phase: 0.2 },
  { id: "type", label: "Type", color: "#F4F4F5", ease: 0.13, offsetX: -54, offsetY: 38, driftSpeed: 1.3, driftAmp: 9, phase: 1.4 },
  { id: "cortex", label: "Cortex", color: "#D69E98", ease: 0.105, offsetX: 72, offsetY: -28, driftSpeed: 1.15, driftAmp: 11, phase: 2.5 },
  { id: "grid", label: "Grid", color: "#B8C4D4", ease: 0.088, offsetX: -82, offsetY: -34, driftSpeed: 1.05, driftAmp: 12, phase: 3.6 },
  { id: "assets", label: "Assets", color: "#E8C5B0", ease: 0.072, offsetX: 108, offsetY: 48, driftSpeed: 0.95, driftAmp: 13, phase: 4.4 },
  { id: "motion", label: "Motion", color: "#C5B4E3", ease: 0.058, offsetX: -112, offsetY: 72, driftSpeed: 0.85, driftAmp: 14, phase: 5.2 },
  { id: "copy", label: "Copy", color: "#A9D4C5", ease: 0.048, offsetX: 46, offsetY: 96, driftSpeed: 0.8, driftAmp: 12, phase: 0.9 },
];

interface AgentMouseSwarmProps {
  /** Activates immediately once Clip-Path Reveal finishes */
  active: boolean;
}

/**
 * 7-Agent Mouse-Following Multiplayer Swarm:
 * - Appears immediately after Clip-Path Reveal finishes.
 * - Continuously follows the user's mouse cursor at 60 FPS with staggered spring physics,
 *   natural formation spread, and subtle velocity sway from the top of the page all the way
 *   down to the very bottom (Contact).
 * - Whenever the mouse hovers any `[data-agent-target]` block (headline, cylinder card,
 *   About column, Contact button), the lead agent snaps to inspect its corner and renders
 *   a live crisp Figma dashed bounding box with real pixel dimensions (`W × H`).
 */
export function AgentMouseSwarm({ active }: AgentMouseSwarmProps) {
  const cursorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const highlightRef = useRef<HTMLDivElement>(null);
  const sizeLabelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    // Start agents gracefully entering from the center aperture where Clip-Path Reveal just opened
    const mouse = { x: w * 0.52, y: h * 0.56, hasMoved: false };
    let lastScrollY = window.scrollY;
    let scrollVel = 0;

    const states = SWARM_AGENTS.map((a, idx) => {
      const angle = (idx / SWARM_AGENTS.length) * Math.PI * 2;
      return {
        x: w * 0.5 + Math.cos(angle) * 240,
        y: h * 0.5 + Math.sin(angle) * 180,
        vx: 0,
        vy: 0,
      };
    });

    let hoveredRect: DOMRect | null = null;
    let hoveredTag = "";
    let lastHitCheck = 0;

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.hasMoved = true;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const t = (now - startTime) * 0.001;

      // Track vertical scroll velocity so the trailing swarm feels physical as you scroll down
      const curScrollY = window.scrollY;
      const dy = curScrollY - lastScrollY;
      lastScrollY = curScrollY;
      scrollVel += (dy - scrollVel) * 0.14;

      // Idle gentle figure-8 if user hasn't touched the mouse yet right after reveal
      if (!mouse.hasMoved) {
        mouse.x = window.innerWidth * 0.48 + Math.cos(t * 0.85) * 140;
        mouse.y = window.innerHeight * 0.54 + Math.sin(t * 1.15) * 70;
      }

      // Periodically detect hovered [data-agent-target] element (~15Hz — super lightweight)
      if (now - lastHitCheck > 65) {
        lastHitCheck = now;
        const els = document.elementsFromPoint(mouse.x, mouse.y);
        let found: HTMLElement | null = null;
        for (let i = 0; i < els.length; i++) {
          const candidate = (els[i] as HTMLElement).closest?.(
            "[data-agent-target]"
          ) as HTMLElement | null;
          if (candidate) {
            found = candidate;
            break;
          }
        }
        if (found) {
          hoveredRect = found.getBoundingClientRect();
          hoveredTag = found.dataset.agentTarget || "Frame";
        } else {
          hoveredRect = null;
          hoveredTag = "";
        }
      }

      // Update live Figma hover selection box around the element under the mouse
      const box = highlightRef.current;
      if (box) {
        if (hoveredRect && hoveredRect.width > 16 && hoveredRect.height > 16) {
          box.style.opacity = "1";
          box.style.transform = `translate3d(${(hoveredRect.left - 6).toFixed(1)}px, ${(hoveredRect.top - 6).toFixed(1)}px, 0)`;
          box.style.width = `${(hoveredRect.width + 12).toFixed(1)}px`;
          box.style.height = `${(hoveredRect.height + 12).toFixed(1)}px`;
          if (sizeLabelRef.current) {
            sizeLabelRef.current.textContent = `${hoveredTag} · ${Math.round(hoveredRect.width)} × ${Math.round(hoveredRect.height)}`;
          }
        } else {
          box.style.opacity = "0";
        }
      }

      // Update all 7 agent cursors following the user's mouse with staggered spring physics
      for (let i = 0; i < SWARM_AGENTS.length; i++) {
        const spec = SWARM_AGENTS[i];
        const st = states[i];

        let targetX =
          mouse.x +
          spec.offsetX +
          Math.cos(t * spec.driftSpeed + spec.phase) * spec.driftAmp;
        let targetY =
          mouse.y +
          spec.offsetY +
          Math.sin(t * spec.driftSpeed * 1.15 + spec.phase) * spec.driftAmp -
          Math.max(-36, Math.min(36, scrollVel * (0.45 + i * 0.12)));

        // When hovering an interactive target block, Agent 0 (Layout) & Agent 1 (Type)
        // snap neatly to inspect its corners while Agents 2..6 flock behind the mouse!
        if (hoveredRect && i === 0) {
          targetX = hoveredRect.right + 4;
          targetY = hoveredRect.top - 4;
        } else if (hoveredRect && i === 1) {
          targetX = hoveredRect.left - 8;
          targetY = hoveredRect.bottom + 4;
        }

        // Clamp comfortably inside viewport bounds so cursors never clip off-screen
        targetX = Math.max(12, Math.min(window.innerWidth - 68, targetX));
        targetY = Math.max(12, Math.min(window.innerHeight - 36, targetY));

        const dx = targetX - st.x;
        const dY = targetY - st.y;
        st.x += dx * spec.ease;
        st.y += dY * spec.ease;

        // Subtle organic bank/tilt proportional to horizontal speed
        const tilt = Math.max(-14, Math.min(14, dx * 0.12));

        const el = cursorRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* Live Figma Selection Frame that follows whichever block your mouse inspects */}
      <div
        ref={highlightRef}
        className="absolute left-0 top-0 rounded-lg border border-dashed border-[#E5A49F]/70 transition-opacity duration-200"
        style={{ opacity: 0 }}
      >
        <span className="absolute -left-1 -top-1 h-2 w-2 border border-[#E5A49F] bg-white" />
        <span className="absolute -right-1 -top-1 h-2 w-2 border border-[#E5A49F] bg-white" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#E5A49F] bg-white" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#E5A49F] bg-white" />
        <span
          ref={sizeLabelRef}
          className="absolute -top-5 left-0 whitespace-nowrap rounded bg-[#E5A49F] px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506]"
        />
      </div>

      {/* 7 Living Multiplayer Agent Cursors following the mouse from top to bottom */}
      {SWARM_AGENTS.map((agent, idx) => (
        <div
          key={agent.id}
          ref={(el) => {
            cursorRefs.current[idx] = el;
          }}
          className="absolute left-0 top-0 will-change-transform"
          style={{ transform: "translate3d(-100px, -100px, 0)" }}
        >
          <div className="flex items-start">
            <svg
              width="17"
              height="19"
              viewBox="0 0 18 20"
              fill="none"
              className="shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
            >
              <path
                d="M1.5 1.5L15.5 9.2L9.2 11.2L6.8 17.5L1.5 1.5Z"
                fill={agent.color}
                stroke="#050506"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="-ml-0.5 mt-3 inline-block whitespace-nowrap rounded px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506] shadow-md"
              style={{ backgroundColor: agent.color }}
            >
              {agent.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Clean lightweight reveal wrapper that also registers the block as an inspectable
 * target (`data-agent-target`) for the mouse-following agent swarm.
 */
export function AgentBlock({
  children,
  active,
  delayMs = 0,
  sizeTag,
  className = "",
}: {
  children: ReactNode;
  active: boolean;
  delayMs?: number;
  sizeTag?: string;
  className?: string;
}) {
  return (
    <div
      data-agent-target={sizeTag}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        active ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
