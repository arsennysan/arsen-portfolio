"use client";

import { useEffect, useState } from "react";

export type BuildStep =
  | "idle"
  | "nav"
  | "headline"
  | "subcopy"
  | "actions"
  | "done";

interface AgentCursor {
  id: string;
  label: string;
  color: string;
  x: number; // viewport %
  y: number; // viewport %
  visible: boolean;
}

interface AgenticBuildOverlayProps {
  active: boolean;
  onStepChange: (step: BuildStep) => void;
  onComplete: () => void;
}

/**
 * Agentic Build Sequence (inspired by multiplayer cursor-swarm site construction):
 * Triggers immediately AFTER the Clip-Path Reveal unveils the Brain Hero.
 * A coordinated swarm of 3 crisp Figma-style agent cursors sweeps across the viewport,
 * placing the navigation bar, Hero display typography, bio copy, and bottom CTAs with
 * brief selection bounding-boxes, then smoothly glides off-screen leaving a spotless UI.
 */
export function AgenticBuildOverlay({
  active,
  onStepChange,
  onComplete,
}: AgenticBuildOverlayProps) {
  const [cursors, setCursors] = useState<AgentCursor[]>([
    { id: "layout", label: "Layout", color: "#E5A49F", x: 18, y: -8, visible: false },
    { id: "type", label: "Type", color: "#E4E4E7", x: -8, y: 74, visible: false },
    { id: "motion", label: "Cortex", color: "#C9A29E", x: 108, y: 84, visible: false },
  ]);
  const [statusLabel, setStatusLabel] = useState("Assembling layout...");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!active) return;

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    // 0ms: Swarm enters — Layout cursor glides along top header
    at(40, () => {
      onStepChange("nav");
      setStatusLabel("Agent 01 · Mounting navigation");
      setCursors([
        { id: "layout", label: "Layout", color: "#E5A49F", x: 12, y: 4.5, visible: true },
        { id: "type", label: "Type", color: "#E4E4E7", x: 8, y: 66, visible: true },
        { id: "motion", label: "Cortex", color: "#C9A29E", x: 88, y: 82, visible: true },
      ]);
    });

    // 480ms: Layout cursor sweeps across top nav links; Type cursor locks onto Hero headline
    at(520, () => {
      onStepChange("headline");
      setStatusLabel("Agent 02 · Setting display type");
      setCursors([
        { id: "layout", label: "Layout", color: "#E5A49F", x: 84, y: 4.5, visible: true },
        { id: "type", label: "Type", color: "#E4E4E7", x: 26, y: 73, visible: true },
        { id: "motion", label: "Cortex", color: "#C9A29E", x: 78, y: 86, visible: true },
      ]);
    });

    // 1050ms: Type cursor drops down to bio subcopy; Motion cursor snaps Selected Works CTA
    at(1080, () => {
      onStepChange("subcopy");
      setStatusLabel("Agent 03 · Linking works & cortex");
      setCursors([
        { id: "layout", label: "Layout", color: "#E5A49F", x: 92, y: 4.5, visible: true },
        { id: "type", label: "Type", color: "#E4E4E7", x: 34, y: 87, visible: true },
        { id: "motion", label: "Cortex", color: "#C9A29E", x: 86, y: 90, visible: true },
      ]);
    });

    // 1600ms: Finalize actions & bottom-right controls
    at(1620, () => {
      onStepChange("actions");
      setStatusLabel("Build ready");
      setCursors([
        { id: "layout", label: "Layout", color: "#E5A49F", x: 95, y: 12, visible: true },
        { id: "type", label: "Type", color: "#E4E4E7", x: 46, y: 89, visible: true },
        { id: "motion", label: "Cortex", color: "#C9A29E", x: 92, y: 94, visible: true },
      ]);
    });

    // 2150ms: Cursors smoothly depart off-screen
    at(2150, () => {
      onStepChange("done");
      setCursors([
        { id: "layout", label: "Layout", color: "#E5A49F", x: 108, y: -6, visible: false },
        { id: "type", label: "Type", color: "#E4E4E7", x: -8, y: 106, visible: false },
        { id: "motion", label: "Cortex", color: "#C9A29E", x: 108, y: 106, visible: false },
      ]);
    });

    // 2700ms: Unmount overlay cleanly
    at(2700, () => {
      setFinished(true);
      onComplete();
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [active, onStepChange, onComplete]);

  if (!active || finished) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* Multiplayer Agent Cursors */}
      {cursors.map((c) => (
        <div
          key={c.id}
          className="absolute left-0 top-0"
          style={{
            transform: `translate3d(${c.x}vw, ${c.y}vh, 0)`,
            opacity: c.visible ? 1 : 0,
            transition:
              "transform 0.62s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease",
          }}
        >
          {/* Crisp vector pointer */}
          <svg
            width="18"
            height="20"
            viewBox="0 0 18 20"
            fill="none"
            className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
          >
            <path
              d="M1.5 1.5L15.5 9.2L9.2 11.2L6.8 17.5L1.5 1.5Z"
              fill={c.color}
              stroke="#050506"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          {/* Compact tag pill */}
          <span
            className="ml-3 -mt-1 inline-block rounded-md px-2 py-0.5 font-mono-quiet text-[10px] font-medium text-[#050506] shadow-md"
            style={{ backgroundColor: c.color }}
          >
            {c.label}
          </span>
        </div>
      ))}

      {/* Subtle bottom-center live agent status bar during the 2s build */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-[#0A0A0D]/90 px-3.5 py-1.5 font-mono-quiet text-[11px] text-[#E4E4E7] shadow-lg transition-opacity duration-300"
        style={{
          opacity: statusLabel === "Build ready" ? 0 : 1,
        }}
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#E5A49F]" />
        {statusLabel}
      </div>
    </div>
  );
}
