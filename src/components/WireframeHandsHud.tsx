"use client";

import { useEffect, useState } from "react";

interface WireframeHandsHudProps {
  /** Key currently being typed programmatically by Neovim intro or terminal */
  activeKey?: string;
  /** Optional status telemetry shown in bottom bar */
  leftCaption?: string;
  rightHint?: string;
  onRightAction?: () => void;
}

const KEY_ROWS = [
  ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
];

const LEFT_HAND_KEYS = new Set([
  "esc", "1", "2", "3", "4", "5", "q", "w", "e", "r", "t",
  "a", "s", "d", "f", "g", "z", "x", "c", "v", "b",
]);

function getFingerIndex(key: string): { hand: "left" | "right"; finger: number } {
  const k = key.toLowerCase();
  if (LEFT_HAND_KEYS.has(k)) {
    if ("esc1qaz".includes(k)) return { hand: "left", finger: 0 };
    if ("2wsx".includes(k)) return { hand: "left", finger: 1 };
    if ("3edc".includes(k)) return { hand: "left", finger: 2 };
    if ("45rfvtgb".includes(k)) return { hand: "left", finger: 3 };
    return { hand: "left", finger: 4 };
  }
  if ("67yhnujm".includes(k)) return { hand: "right", finger: 1 };
  if ("8ik,".includes(k)) return { hand: "right", finger: 2 };
  if ("9ol.".includes(k)) return { hand: "right", finger: 3 };
  if ("0-=p[];'/".includes(k)) return { hand: "right", finger: 4 };
  return { hand: "right", finger: 0 };
}

function WireframeHandSvg({
  side,
  activeFinger,
}: {
  side: "left" | "right";
  activeFinger: number | null;
}) {
  const flip = side === "right" ? "scale(-1, 1) translate(-110, 0)" : "";

  // 5 anatomical wireframe fingers (x tip, y tip, base x, base y)
  const fingers = [
    { tx: 14, ty: 26, mx: 18, my: 44, bx: 24, by: 62 }, // pinky
    { tx: 32, ty: 14, mx: 34, my: 36, bx: 37, by: 58 }, // ring
    { tx: 52, ty: 8, mx: 52, my: 34, bx: 52, by: 56 },  // middle
    { tx: 72, ty: 16, mx: 69, my: 38, bx: 66, by: 58 }, // index
    { tx: 94, ty: 48, mx: 84, my: 58, bx: 74, by: 70 }, // thumb
  ];

  return (
    <svg
      viewBox="0 0 110 92"
      className="h-[68px] w-[84px] sm:h-[78px] sm:w-[98px]"
      fill="none"
    >
      <g transform={flip}>
        {/* Palm wireframe polygon */}
        <polygon
          points="24,62 37,58 52,56 66,58 74,70 64,86 30,86"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="0.9"
          fill="rgba(255,255,255,0.02)"
        />
        {/* Internal metacarpal triangulation lines */}
        <line x1="37" y1="58" x2="30" y2="86" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
        <line x1="52" y1="56" x2="47" y2="86" stroke="rgba(255,255,255,0.18)" strokeWidth="0.7" />
        <line x1="66" y1="58" x2="64" y2="86" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
        <line x1="24" y1="62" x2="66" y2="58" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" />

        {/* Fingers with dynamic downward tap displacement when active */}
        {fingers.map((f, idx) => {
          const isTap = activeFinger === idx;
          const dy = isTap ? 5.5 : 0;
          const stroke = isTap ? "#FFFFFF" : "rgba(255,255,255,0.44)";
          const nodeFill = isTap ? "#FFFFFF" : "rgba(255,255,255,0.55)";
          return (
            <g key={idx} className="transition-all duration-75">
              <polyline
                points={`${f.bx},${f.by} ${f.mx},${f.my + dy * 0.5} ${f.tx},${f.ty + dy}`}
                stroke={stroke}
                strokeWidth={isTap ? "1.35" : "0.95"}
              />
              <circle cx={f.bx} cy={f.by} r="1.5" fill="rgba(255,255,255,0.4)" />
              <circle cx={f.mx} cy={f.my + dy * 0.5} r={isTap ? "2.1" : "1.5"} fill={nodeFill} />
              <circle cx={f.tx} cy={f.ty + dy} r={isTap ? "2.6" : "1.7"} fill={nodeFill} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/**
 * Iconic Persistent Bottom Wireframe Hands + QWERTY Keyboard HUD:
 * Mirrors the signature bottom interactive biometric-keyboard visualizer from the reference,
 * reacting in real time to both automated Neovim typing and physical user keystrokes.
 */
export function WireframeHandsHud({
  activeKey,
  leftCaption = "// genomics, machine learning, open science.",
  rightHint = "Enter [→]",
  onRightAction,
}: WireframeHandsHudProps) {
  const [userKey, setUserKey] = useState<string>("");
  const [handWeight, setHandWeight] = useState("0.456141");

  useEffect(() => {
    let clearTimer: number | undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key === "Escape" ? "esc" : e.key.toLowerCase();
      setUserKey(k);
      setHandWeight((0.35 + Math.random() * 0.45).toFixed(6));
      if (clearTimer) window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => setUserKey(""), 160);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (clearTimer) window.clearTimeout(clearTimer);
    };
  }, []);

  useEffect(() => {
    if (activeKey) {
      setHandWeight((0.41 + ((activeKey.charCodeAt(0) * 17) % 50) / 100).toFixed(6));
    }
  }, [activeKey]);

  const liveKey = (userKey || activeKey || "").toLowerCase();
  const activeHit = liveKey ? getFingerIndex(liveKey) : null;

  return (
    <div className="pointer-events-auto relative z-20 w-full border-t border-white/[0.1] bg-black/95 px-4 pb-3 pt-2.5 sm:px-6">
      {/* Center Wireframe Hands + Live QWERTY Matrix */}
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <div className="relative flex w-full items-center justify-center gap-4 sm:gap-8">
          {/* Left telemetry readout */}
          <span className="hidden font-mono-quiet text-[10px] text-white/35 md:inline">
            [hand-w] {handWeight}
          </span>

          {/* Wireframe Keyboard Overlay + Flanking Articulated Hands */}
          <div className="relative flex items-center justify-center">
            <div className="flex flex-col items-center gap-0.5 font-mono-quiet text-[9px] tracking-[0.18em] text-white/30 select-none">
              {KEY_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="flex items-center gap-1.5 sm:gap-2">
                  {row.map((k) => {
                    const lit = liveKey === k;
                    return (
                      <span
                        key={k}
                        className={`inline-flex min-w-[14px] items-center justify-center rounded-[2px] px-0.5 py-px transition-all duration-75 ${
                          lit
                            ? "bg-white font-semibold text-black shadow-[0_0_8px_rgba(255,255,255,0.85)]"
                            : "text-white/35"
                        }`}
                      >
                        {k}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Dual Wireframe Hands layered softly across keyboard */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-4 opacity-90 sm:gap-8">
              <WireframeHandSvg
                side="left"
                activeFinger={activeHit?.hand === "left" ? activeHit.finger : null}
              />
              <WireframeHandSvg
                side="right"
                activeFinger={activeHit?.hand === "right" ? activeHit.finger : null}
              />
            </div>
          </div>

          {/* Right telemetry readout */}
          <span className="hidden font-mono-quiet text-[10px] text-white/35 md:inline">
            [key] {liveKey || "idle"}
          </span>
        </div>
      </div>

      {/* Bottom Terminal Tagline + Action */}
      <div className="mx-auto mt-2 flex max-w-[1440px] items-center justify-between font-mono-quiet text-[11px] text-white/45">
        <span>{leftCaption}</span>
        {onRightAction ? (
          <button
            type="button"
            onClick={onRightAction}
            className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-0.5 text-[10px] text-white/80 transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            {rightHint}
          </button>
        ) : (
          <span className="text-[10px] text-white/40">{rightHint}</span>
        )}
      </div>
    </div>
  );
}
