"use client";

import { useEffect, useRef, useState } from "react";

export type BuildStep =
  | "idle"
  | "nav"
  | "headline"
  | "subcopy"
  | "actions"
  | "hero_done";

export interface SectionBuildState {
  heroStep: BuildStep;
  worksBuilt: boolean;
  worksBuilding: boolean;
  aboutBuilt: boolean;
  aboutBuilding: boolean;
  contactBuilt: boolean;
  contactBuilding: boolean;
  allDone: boolean;
}

interface AgentCursor {
  id: string;
  label: string;
  color: string;
  x: number; // viewport %
  y: number; // viewport %
  visible: boolean;
}

interface AgenticSwarmOverlayProps {
  active: boolean;
  sectionIndex: number; // 0 = Hero, 1 = Works, 2 = About, 3 = Contact
  activeProjectIndex: number;
  onStateChange: (state: SectionBuildState) => void;
}

const AGENT_ROSTER: { id: string; label: string; color: string }[] = [
  { id: "layout", label: "Layout", color: "#E5A49F" },
  { id: "type", label: "Type", color: "#F4F4F5" },
  { id: "cortex", label: "Cortex", color: "#D69E98" },
  { id: "grid", label: "Grid", color: "#B8C4D4" },
  { id: "assets", label: "Assets", color: "#E8C5B0" },
  { id: "shader", label: "Motion", color: "#C5B4E3" },
  { id: "copy", label: "Copy", color: "#A9D4C5" },
];

function makeCursors(
  coords: [number, number, boolean][]
): AgentCursor[] {
  return AGENT_ROSTER.map((agent, idx) => {
    const [x, y, visible] = coords[idx] ?? [50, 50, false];
    return { ...agent, x, y, visible };
  });
}

/**
 * Full-Site 7-Agent Multiplayer Build Swarm:
 * Starts immediately after the Clip-Path Reveal and stays alive across the entire scroll journey
 * (Hero -> Works 3D Cylinder -> About -> Contact), actively assembling each section with dashed
 * Figma selection frames and retiring cleanly once Contact is finished.
 */
export function AgenticSwarmOverlay({
  active,
  sectionIndex,
  activeProjectIndex,
  onStateChange,
}: AgenticSwarmOverlayProps) {
  const [cursors, setCursors] = useState<AgentCursor[]>(() =>
    makeCursors([
      [14, -8, false],
      [-8, 68, false],
      [108, 76, false],
      [48, -8, false],
      [106, 36, false],
      [-8, 34, false],
      [78, 108, false],
    ])
  );
  const [statusLabel, setStatusLabel] = useState("7 agents online · Building Hero");
  const [showStatus, setShowStatus] = useState(false);

  const stateRef = useRef<SectionBuildState>({
    heroStep: "idle",
    worksBuilt: false,
    worksBuilding: false,
    aboutBuilt: false,
    aboutBuilding: false,
    contactBuilt: false,
    contactBuilding: false,
    allDone: false,
  });

  const onStateChangeRef = useRef(onStateChange);
  useEffect(() => {
    onStateChangeRef.current = onStateChange;
  }, [onStateChange]);

  const emitState = (patch: Partial<SectionBuildState>) => {
    stateRef.current = { ...stateRef.current, ...patch };
    onStateChangeRef.current(stateRef.current);
  };

  // 1. HERO BUILD SEQUENCE (runs immediately after Clip-Path Reveal)
  useEffect(() => {
    if (!active) return;

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    setShowStatus(true);

    at(40, () => {
      emitState({ heroStep: "nav" });
      setStatusLabel("7 agents · Mounting header & grid");
      setCursors(
        makeCursors([
          [11, 4.5, true],
          [12, 65, true],
          [82, 74, true],
          [52, 4.5, true],
          [74, 34, true],
          [30, 38, true],
          [22, 84, true],
        ])
      );
    });

    at(520, () => {
      emitState({ heroStep: "headline" });
      setStatusLabel("7 agents · Setting Hero display typography");
      setCursors(
        makeCursors([
          [85, 4.5, true],
          [24, 71, true],
          [56, 46, true],
          [91, 4.5, true],
          [42, 69, true],
          [66, 52, true],
          [16, 82, true],
        ])
      );
    });

    at(1050, () => {
      emitState({ heroStep: "subcopy" });
      setStatusLabel("7 agents · Composing bio & brain stage");
      setCursors(
        makeCursors([
          [78, 14, true],
          [33, 84, true],
          [78, 86, true],
          [46, 22, true],
          [64, 42, true],
          [48, 56, true],
          [26, 86, true],
        ])
      );
    });

    at(1580, () => {
      emitState({ heroStep: "actions" });
      setStatusLabel("7 agents · Hero ready — scroll to continue build");
      setCursors(
        makeCursors([
          [92, 16, true],
          [18, 91, true],
          [85, 89, true],
          [6, 42, true],
          [92, 46, true],
          [8, 64, true],
          [90, 72, true],
        ])
      );
    });

    at(2150, () => {
      emitState({ heroStep: "hero_done" });
      // Cursors stay softly poised near edges ready to build Works, About & Contact as user scrolls!
      setCursors(
        makeCursors([
          [93, 22, true],
          [5, 58, true],
          [92, 82, true],
          [6, 30, true],
          [94, 54, true],
          [4, 78, true],
          [88, 66, true],
        ])
      );
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [active]);

  // 2. WORKS BUILD SEQUENCE (triggers as user scrolls into #works)
  useEffect(() => {
    if (!active || sectionIndex !== 1 || stateRef.current.allDone) return;

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    if (!stateRef.current.worksBuilt) {
      emitState({ worksBuilding: true });
      setStatusLabel("7 agents · Assembling 3D Cylinder Works");

      at(40, () => {
        setCursors(
          makeCursors([
            [18, 16, true],
            [28, 18, true],
            [86, 17, true],
            [50, 52, true],
            [36, 46, true],
            [66, 48, true],
            [24, 88, true],
          ])
        );
      });

      at(580, () => {
        emitState({ worksBuilt: true, worksBuilding: true });
        setStatusLabel("7 agents · Binding live previews to 3D cylinder");
        setCursors(
          makeCursors([
            [82, 18, true],
            [42, 68, true],
            [74, 56, true],
            [16, 54, true],
            [56, 44, true],
            [62, 64, true],
            [52, 90, true],
          ])
        );
      });

      at(1350, () => {
        emitState({ worksBuilt: true, worksBuilding: false });
        setStatusLabel("7 agents · Works live — keep scrolling to About");
        setCursors(
          makeCursors([
            [94, 26, true],
            [4, 46, true],
            [93, 72, true],
            [5, 72, true],
            [91, 48, true],
            [6, 28, true],
            [88, 86, true],
          ])
        );
      });
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [active, sectionIndex]);

  // Subtle agent reaction when switching cylinder cards while still before Contact
  useEffect(() => {
    if (
      !active ||
      sectionIndex !== 1 ||
      !stateRef.current.worksBuilt ||
      stateRef.current.worksBuilding ||
      stateRef.current.allDone
    ) {
      return;
    }

    const offset = (activeProjectIndex % 3) * 6;
    setCursors(
      makeCursors([
        [92, 24 + offset, true],
        [6, 44 + offset, true],
        [72 - offset, 62, true],
        [18 + offset, 88, true],
        [52 + offset * 0.5, 42, true],
        [34 + offset, 58, true],
        [86, 76 - offset, true],
      ])
    );
  }, [active, sectionIndex, activeProjectIndex]);

  // 3. ABOUT BUILD SEQUENCE (triggers as user scrolls into #about)
  useEffect(() => {
    if (!active || sectionIndex !== 2 || stateRef.current.allDone) return;

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    if (!stateRef.current.aboutBuilt) {
      emitState({ aboutBuilding: true });
      setStatusLabel("7 agents · Composing Profile & Capabilities");

      at(40, () => {
        setCursors(
          makeCursors([
            [16, 30, true],
            [24, 42, true],
            [64, 34, true],
            [48, 62, true],
            [66, 62, true],
            [82, 62, true],
            [52, 40, true],
          ])
        );
      });

      at(620, () => {
        emitState({ aboutBuilt: true, aboutBuilding: true });
        setStatusLabel("7 agents · Aligning stack columns");
        setCursors(
          makeCursors([
            [36, 32, true],
            [18, 56, true],
            [78, 38, true],
            [50, 74, true],
            [68, 74, true],
            [84, 74, true],
            [62, 46, true],
          ])
        );
      });

      at(1350, () => {
        emitState({ aboutBuilt: true, aboutBuilding: false });
        setStatusLabel("7 agents · Heading to Contact");
        setCursors(
          makeCursors([
            [93, 30, true],
            [5, 38, true],
            [92, 66, true],
            [6, 68, true],
            [90, 48, true],
            [4, 80, true],
            [86, 82, true],
          ])
        );
      });
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [active, sectionIndex]);

  // 4. CONTACT FINAL BUILD SEQUENCE -> All 7 agents finish the site & depart cleanly!
  useEffect(() => {
    if (!active || sectionIndex !== 3 || stateRef.current.allDone) return;

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    emitState({
      worksBuilt: true,
      aboutBuilt: true,
      contactBuilding: true,
    });
    setStatusLabel("7 agents · Finalizing Contact & links");

    at(40, () => {
      setCursors(
        makeCursors([
          [20, 56, true],
          [32, 64, true],
          [72, 62, true],
          [84, 62, true],
          [56, 78, true],
          [24, 78, true],
          [78, 78, true],
        ])
      );
    });

    at(680, () => {
      emitState({ contactBuilt: true, contactBuilding: true });
      setStatusLabel("All sections built ✓");
      setCursors(
        makeCursors([
          [42, 60, true],
          [18, 68, true],
          [66, 66, true],
          [86, 66, true],
          [48, 82, true],
          [30, 82, true],
          [82, 82, true],
        ])
      );
    });

    at(1500, () => {
      emitState({ contactBuilt: true, contactBuilding: false });
      // All 7 cursors gracefully glide off-screen once Contact is assembled
      setCursors(
        makeCursors([
          [110, -8, false],
          [-10, 62, false],
          [110, 40, false],
          [48, 112, false],
          [112, 86, false],
          [-10, 110, false],
          [92, 112, false],
        ])
      );
    });

    at(2100, () => {
      setShowStatus(false);
      emitState({ allDone: true });
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [active, sectionIndex]);

  if (!active || stateRef.current.allDone) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* 7 Multiplayer Agent Cursors */}
      {cursors.map((c, idx) => (
        <div
          key={c.id}
          className="absolute left-0 top-0"
          style={{
            transform: `translate3d(${c.x}vw, ${c.y}vh, 0)`,
            opacity: c.visible ? 1 : 0,
            transition: `transform ${0.58 + (idx % 3) * 0.11}s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease`,
          }}
        >
          <svg
            width="17"
            height="19"
            viewBox="0 0 18 20"
            fill="none"
            className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
          >
            <path
              d="M1.5 1.5L15.5 9.2L9.2 11.2L6.8 17.5L1.5 1.5Z"
              fill={c.color}
              stroke="#050506"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="-mt-1 ml-3 inline-block rounded px-1.5 py-0.5 font-mono-quiet text-[9px] font-medium text-[#050506] shadow-md"
            style={{ backgroundColor: c.color }}
          >
            {c.label}
          </span>
        </div>
      ))}

      {/* Subtle top-center agent build telemetry pill (vanishes cleanly once Contact finishes) */}
      <div
        className="absolute left-1/2 top-[74px] -translate-x-1/2 rounded-full border border-white/[0.12] bg-[#0A0A0D]/90 px-3.5 py-1 font-mono-quiet text-[10px] text-[#E4E4E7] shadow-lg transition-opacity duration-400"
        style={{
          opacity: showStatus ? 1 : 0,
        }}
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#E5A49F]" />
        {statusLabel}
      </div>
    </div>
  );
}
