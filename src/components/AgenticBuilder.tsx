"use client";

import { useEffect, useState, type ReactNode } from "react";

export function AgentPointerSvg({
  color,
  label,
  action,
}: {
  color: string;
  label: string;
  action?: string;
}) {
  return (
    <div className="pointer-events-none flex items-start">
      <svg
        width="17"
        height="19"
        viewBox="0 0 18 20"
        fill="none"
        className="shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
      >
        <path
          d="M1.5 1.5L15.5 9.2L9.2 11.2L6.8 17.5L1.5 1.5Z"
          fill={color}
          stroke="#050506"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="-ml-0.5 mt-3 inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506] shadow-md"
        style={{ backgroundColor: color }}
      >
        <span>{label}</span>
        {action && <span className="opacity-65">· {action}</span>}
      </span>
    </div>
  );
}

interface AgentBlockProps {
  children: ReactNode;
  /** True once this section's build is triggered */
  active: boolean;
  /** Delay before this specific agent grabs and drags this block */
  delayMs?: number;
  /** Duration of the physical drag/resize motion */
  durationMs?: number;
  agent: string;
  color: string;
  /** "drag" physically drags & drops block from offset; "resize" stretches from top-left while cursor pulls bottom-right handle */
  mode?: "drag" | "resize";
  fromX?: number;
  fromY?: number;
  fromRotate?: number;
  sizeTag?: string;
  className?: string;
}

/**
 * Physical Agentic Construction Wrapper:
 * When `active` turns true (as the user scrolls into a section), an AI agent cursor
 * literally latches onto this real DOM element with a Figma selection box, 4 corner handles,
 * live dimension readout, and alignment smart-guide—dragging or resizing it smoothly into its
 * final snapped position, then releasing cleanly.
 */
export function AgentBlock({
  children,
  active,
  delayMs = 0,
  durationMs = 920,
  agent,
  color,
  mode = "drag",
  fromX = -90,
  fromY = 48,
  fromRotate = -2.2,
  sizeTag,
  className = "",
}: AgentBlockProps) {
  // 0 = waiting off-position, 1 = actively being dragged/resized by cursor, 2 = snapped guide flash, 3 = released/clean
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    if (!active) {
      setStage(0);
      return;
    }

    const t1 = window.setTimeout(() => setStage(1), delayMs);
    const t2 = window.setTimeout(() => setStage(2), delayMs + durationMs);
    const t3 = window.setTimeout(() => setStage(3), delayMs + durationMs + 420);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [active, delayMs, durationMs]);

  const isWaiting = stage === 0;
  const isMoving = stage === 1;
  const isSnapped = stage === 2;
  const showChrome = isMoving || isSnapped;

  const transformValue = isWaiting
    ? mode === "resize"
      ? "scale3d(0.76, 0.72, 1)"
      : `translate3d(${fromX}px, ${fromY}px, 0) rotate(${fromRotate}deg)`
    : "translate3d(0, 0, 0) rotate(0deg) scale3d(1, 1, 1)";

  return (
    <div
      className={`relative ${className}`}
      style={{
        transformOrigin: mode === "resize" ? "top left" : "center center",
        transform: transformValue,
        opacity: isWaiting ? 0 : 1,
        transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${Math.round(durationMs * 0.45)}ms ease`,
      }}
    >
      {/* Active Figma Bounding Box + 4 Corner Resize Handles while being dragged/resized */}
      {showChrome && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 z-30 rounded-lg transition-opacity duration-300"
          style={{
            border: `1px ${isSnapped ? "solid" : "dashed"} ${color}`,
            opacity: isSnapped ? 0.55 : 0.95,
          }}
        >
          {/* 4 Figma corner handles */}
          <span
            className="absolute -left-1 -top-1 h-2 w-2 bg-white"
            style={{ border: `1px solid ${color}` }}
          />
          <span
            className="absolute -right-1 -top-1 h-2 w-2 bg-white"
            style={{ border: `1px solid ${color}` }}
          />
          <span
            className="absolute -bottom-1 -left-1 h-2 w-2 bg-white"
            style={{ border: `1px solid ${color}` }}
          />
          <span
            className="absolute -bottom-1 -right-1 h-2 w-2 bg-white"
            style={{ border: `1px solid ${color}` }}
          />

          {/* Dimension / Snap badge */}
          {sizeTag && (
            <span
              className="absolute -top-5 left-0 rounded px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506]"
              style={{ backgroundColor: color }}
            >
              {isSnapped ? `${sizeTag} · snapped` : sizeTag}
            </span>
          )}

          {/* Alignment Smart-Guide Hairline on Snap */}
          {isSnapped && (
            <>
              <span
                className="absolute -left-[25vw] right-[-25vw] top-0 h-px opacity-45"
                style={{ backgroundColor: color }}
              />
              <span
                className="absolute bottom-[-18vh] left-0 top-[-18vh] w-px opacity-35"
                style={{ backgroundColor: color }}
              />
            </>
          )}

          {/* Attached Agent Cursor physically holding the moving corner/handle */}
          <div
            className={`absolute z-40 transition-all duration-300 ${
              mode === "resize"
                ? "-bottom-2 -right-2"
                : "-top-1.5 right-6"
            }`}
            style={{
              opacity: isSnapped ? 0 : 1,
              transform: isSnapped ? "translate(18px, -14px)" : "translate(0, 0)",
            }}
          >
            <AgentPointerSvg
              color={color}
              label={agent}
              action={mode === "resize" ? "resizing" : "dragging"}
            />
          </div>
        </div>
      )}

      {children}
    </div>
  );
}

interface RoamingSwarmProps {
  active: boolean;
  sectionIndex: number; // 0 = Hero, 1 = Works, 2 = About, 3 = Contact
  contactFinished: boolean;
}

const ROAMING_AGENTS = [
  { id: "r1", label: "Grid", color: "#B8C4D4" },
  { id: "r2", label: "Tokens", color: "#C5B4E3" },
  { id: "r3", label: "Guides", color: "#E8C5B0" },
];

/**
 * Companion Roaming Agents + Live Marquee Wireframe Drawer:
 * While the individual `AgentBlock` cursors physically drag/resize every UI block,
 * 3 roaming helper agents actively draw live wireframe marquee boxes and measure spacing
 * across the viewport as you scroll—retiring cleanly once Contact is built.
 */
export function AgentSwarmCoordinator({
  active,
  sectionIndex,
  contactFinished,
}: RoamingSwarmProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!active || contactFinished) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 4);
    }, 1150);
    return () => window.clearInterval(id);
  }, [active, contactFinished]);

  if (!active || contactFinished) return null;

  const sectionStatus = [
    "Agents building · Hero layout & display type",
    "Agents building · Dragging 3D Cylinder Works",
    "Agents building · Placing About & stack columns",
    "Agents building · Finalizing Contact & links",
  ][sectionIndex] ?? "Agents building";

  // Distinct active marquee & guide coordinates per section + tick
  const presets: [number, number][][] = [
    // Hero
    [
      [72, 22], [18, 52], [82, 74],
      [64, 34], [28, 62], [76, 82],
      [78, 26], [14, 70], [88, 68],
      [68, 42], [32, 58], [80, 86],
    ],
    // Works
    [
      [14, 24], [84, 30], [50, 86],
      [22, 62], [78, 56], [42, 22],
      [12, 46], [86, 68], [60, 88],
      [30, 26], [74, 36], [28, 86],
    ],
    // About
    [
      [12, 26], [54, 48], [86, 64],
      [38, 34], [68, 68], [20, 72],
      [48, 28], [82, 46], [32, 66],
      [18, 40], [60, 74], [88, 56],
    ],
    // Contact
    [
      [18, 56], [76, 60], [52, 82],
      [34, 62], [84, 68], [26, 80],
      [44, 58], [72, 74], [64, 84],
      [22, 66], [80, 62], [48, 78],
    ],
  ];

  const sectionCoords = presets[sectionIndex] ?? presets[0];
  const baseIdx = tick * 3;
  const c0 = sectionCoords[baseIdx] ?? [20, 30];
  const c1 = sectionCoords[baseIdx + 1] ?? [75, 45];
  const c2 = sectionCoords[baseIdx + 2] ?? [50, 80];
  const coords = [c0, c1, c2];

  // Live dashed wireframe marquee box drawn by helper agent 0
  const boxW = 110 + (tick % 3) * 46;
  const boxH = 54 + ((tick + 1) % 3) * 28;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* Live Wireframe Marquee Box being sketched by Grid agent */}
      <div
        className="absolute left-0 top-0 rounded-md border border-dashed border-[#B8C4D4]/45 bg-[#B8C4D4]/[0.03]"
        style={{
          width: `${boxW}px`,
          height: `${boxH}px`,
          transform: `translate3d(calc(${c0[0]}vw - ${boxW}px), calc(${c0[1]}vh - ${boxH}px), 0)`,
          transition:
            "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), width 0.7s ease, height 0.7s ease",
        }}
      >
        <span className="absolute -top-4 left-0 font-mono-quiet text-[9px] text-[#B8C4D4]/80">
          {boxW} × {boxH}
        </span>
      </div>

      {/* 3 Roaming Helper Agent Cursors */}
      {ROAMING_AGENTS.map((agent, i) => {
        const [x, y] = coords[i];
        return (
          <div
            key={agent.id}
            className="absolute left-0 top-0"
            style={{
              transform: `translate3d(${x}vw, ${y}vh, 0)`,
              transition: `transform ${0.78 + i * 0.14}s cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
          >
            <AgentPointerSvg
              color={agent.color}
              label={agent.label}
              action={i === 0 ? "framing" : i === 1 ? "styling" : "aligning"}
            />
          </div>
        );
      })}

      {/* Compact live build progress bar under top header */}
      <div className="absolute left-1/2 top-[74px] -translate-x-1/2 rounded-full border border-white/[0.12] bg-[#0A0A0D]/90 px-3.5 py-1 font-mono-quiet text-[10px] text-[#E4E4E7] shadow-lg">
        <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#E5A49F]" />
        {sectionStatus}
      </div>
    </div>
  );
}
