"use client";

import { useEffect, useRef, useState } from "react";

interface NeovimIntroStageProps {
  onKeystroke: (key: string) => void;
  onComplete: () => void;
}

const CODE_LINES = [
  `import { AlphaFold, ClinVar, GTEx } from "@arsen/genomics";`,
  `import { PanCancerClassifier } from "./tcga/oncotype";`,
  `import { DifferentialExpr } from "./plates/stats";`,
  ``,
  `export function BioWorkspace() {`,
  `  const databases = 8;`,
  `  const cohorts = 32; // TCGA macro-F1: 0.95`,
  ``,
  `  return (`,
  `    <ResearchPipeline mode="trilingual" lang={["EN", "RU", "KZ"]}>`,
  `      <GeneDossier`,
  `        sources={[AlphaFold, ClinVar, GTEx]}`,
  `        // i build the bioinformatics tools i want to use`,
  `        classifier={PanCancerClassifier}`,
  `        figures={DifferentialExpr}`,
  `      />`,
  `    </ResearchPipeline>`,
  `  );`,
  `}`,
];

const SPLIT_LINES = [
  `# oncotype_expr.py — TCGA RNA-seq`,
  `from sklearn.pipeline import Pipeline`,
  `import shap, umap`,
  ``,
  `COHORTS = 32  # pan-cancer tissue origin`,
  `MACRO_F1 = 0.95`,
  ``,
  `def classify_tumor(expr_matrix):`,
  `    model = Pipeline([("norm", LogTPM()), ("clf", LinearSVC())])`,
  `    # leakage-safe nested CV + CPTAC-3`,
  `    return model.fit_predict(expr_matrix)`,
];

const ASCII_HELIX = [
  "        .:+===+:.        ",
  "     .-*##*++*##*-.      ",
  "   .=##=.  ..  .=##=.    ",
  "  .*#+.  :====:  .+#*.   ",
  "  +##:  *ATCGTA*  :##+   ",
  "  .*#+.  :====:  .+#*.   ",
  "   .=##=.  ..  .=##=.    ",
  "     .-*##*++*##*-.      ",
  "        .:+===+:.        ",
  "     .-*##*++*##*-.      ",
  "   .=##=.  ..  .=##=.    ",
  "  .*#+.  :====:  .+#*.   ",
  "  +##:  *GCTAGC*  :##+   ",
  "  .*#+.  :====:  .+#*.   ",
  "   .=##=.  ..  .=##=.    ",
  "     .-*##*++*##*-.      ",
];

/**
 * Hyperspace Black-Hole Radial Warp Portal (mirrors 00:09–00:10 in reference video):
 * Pure crisp white warp rays bursting outward around an expanding pure-black central void.
 */
function HyperspacePortal({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const rays = Array.from({ length: 180 }, (_, i) => ({
      angle: (i / 180) * Math.PI * 2 + (Math.random() - 0.5) * 0.04,
      speed: 0.7 + Math.random() * 1.4,
      len: 40 + Math.random() * 190,
      alpha: 0.35 + Math.random() * 0.65,
      offset: Math.random() * 120,
    }));

    const start = performance.now();
    const duration = 920;
    let rafId = 0;

    const draw = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const ease = p * p * (3 - 2 * p);

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.hypot(cx, cy) * 1.15;
      const voidR = 60 + ease * maxR * 0.92;

      // Crisp white radial warp streaks bursting outside the black sphere
      rays.forEach((r) => {
        const inner = voidR + r.offset * (1 - ease * 0.5);
        const outer = inner + r.len * (0.6 + ease * 1.9 * r.speed);
        ctx.strokeStyle = `rgba(255,255,255,${(r.alpha * (1 - p * 0.65)).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(r.angle) * inner, cy + Math.sin(r.angle) * inner);
        ctx.lineTo(cx + Math.cos(r.angle) * outer, cy + Math.sin(r.angle) * outer);
        ctx.stroke();
      });

      // Pure black expanding event-horizon ring
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.arc(cx, cy, voidR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(255,255,255,${Math.max(0, 0.85 - p * 0.85).toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, voidR, 0, Math.PI * 2);
      ctx.stroke();

      if (p < 1) {
        rafId = requestAnimationFrame(draw);
      } else {
        onDone();
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 h-full w-full bg-black"
    />
  );
}

/**
 * Opening Live Neovim Bioinformatics Intro (mirrors 00:00–00:10 of reference video):
 * - Rapidly types Arsen's real bioinformatics code in a Neovim buffer
 * - Displays INSERT -> NORMAL mode transitions, `:colorscheme bio-mono`, floating ASCII DNA helix
 * - Splits buffer (`:vsplit`), then launches the Hyperspace Black-Hole Portal into the workspace
 * - Press Enter or click "Enter workspace" anytime to skip straight through the portal
 */
export function NeovimIntroStage({
  onKeystroke,
  onComplete,
}: NeovimIntroStageProps) {
  const [visibleChars, setVisibleChars] = useState(0);
  const [vimMode, setVimMode] = useState<"INSERT" | "NORMAL" | "COMMAND">("INSERT");
  const [cmdLine, setCmdLine] = useState("");
  const [showAscii, setShowAscii] = useState(false);
  const [showSplit, setShowSplit] = useState(false);
  const [asciiTick, setAsciiTick] = useState(0);
  const [warping, setWarping] = useState(false);

  const fullText = CODE_LINES.join("\n");

  const triggerWarp = () => {
    setWarping(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape") {
        setWarping(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Fast automated typing choreography (~4.2s total before hyperspace warp)
  useEffect(() => {
    if (warping) return;

    const timer = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(timer);
          return prev;
        }
        const step = 6;
        const next = Math.min(fullText.length, prev + step);
        const ch = fullText[next - 1] || "";
        if (ch && ch.trim()) onKeystroke(ch);
        return next;
      });
    }, 28);

    const tAscii = window.setTimeout(() => {
      setVimMode("NORMAL");
      setCmdLine(":colorscheme bio-mono");
      setShowAscii(true);
    }, 2350);

    const tSplit = window.setTimeout(() => {
      setVimMode("COMMAND");
      setCmdLine(":vsplit oncotype_expr.py");
      setShowSplit(true);
    }, 3450);

    const tWarp = window.setTimeout(() => {
      setWarping(true);
    }, 4550);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(tAscii);
      window.clearTimeout(tSplit);
      window.clearTimeout(tWarp);
    };
  }, [fullText, onKeystroke, warping]);

  // Subtle ASCII DNA shimmer
  useEffect(() => {
    if (!showAscii || warping) return;
    const id = window.setInterval(() => setAsciiTick((v) => v + 1), 110);
    return () => window.clearInterval(id);
  }, [showAscii, warping]);

  if (warping) {
    return <HyperspacePortal onDone={onComplete} />;
  }

  const typedLines = fullText.slice(0, visibleChars).split("\n");

  return (
    <div className="relative flex flex-1 flex-col justify-center overflow-hidden px-4 py-4 font-mono-quiet sm:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col border border-white/[0.12] bg-black">
        {/* Editor Panes */}
        <div
          className={`relative grid min-h-[340px] sm:min-h-[410px] ${
            showSplit ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {/* Left Primary Buffer */}
          <div className="relative overflow-hidden p-4 text-[11px] leading-[1.65] sm:p-6 sm:text-[12.5px]">
            {typedLines.map((line, i) => {
              const isComment = line.trim().startsWith("//");
              const isKeyword =
                line.startsWith("import") || line.startsWith("export");
              return (
                <div key={i} className="flex gap-4">
                  <span className="w-5 shrink-0 select-none text-right text-white/25">
                    {i + 1}
                  </span>
                  <span
                    className={
                      isComment
                        ? "text-white/95 underline decoration-white/30 underline-offset-4"
                        : isKeyword
                          ? "text-white/55"
                          : "text-white/80"
                    }
                  >
                    {line || " "}
                    {i === typedLines.length - 1 && (
                      <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-white align-middle" />
                    )}
                  </span>
                </div>
              );
            })}

            {/* Floating Animated ASCII DNA Helix overlay (mirrors 00:06–00:08) */}
            {showAscii && (
              <pre
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-8 hidden select-none text-[10px] leading-[1.2] text-white/75 drop-shadow-[0_0_12px_rgba(255,255,255,0.2)] sm:block"
              >
                {ASCII_HELIX.map((_, idx) => {
                  const shifted = ASCII_HELIX[(idx + asciiTick) % ASCII_HELIX.length];
                  return shifted;
                }).join("\n")}
              </pre>
            )}
          </div>

          {/* Right Split Buffer (`:vsplit oncotype_expr.py`) */}
          {showSplit && (
            <div className="hidden border-l border-white/[0.12] p-4 text-[11px] leading-[1.65] sm:p-6 sm:text-[12px] md:block">
              {SPLIT_LINES.map((line, i) => (
                <div key={i} className="flex gap-4">
                  <span className="w-5 shrink-0 select-none text-right text-white/25">
                    {i + 1}
                  </span>
                  <span
                    className={
                      line.trim().startsWith("#")
                        ? "text-white/45"
                        : "text-white/80"
                    }
                  >
                    {line || " "}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Authentic Neovim Statusline */}
        <div className="flex items-center justify-between border-t border-white/[0.12] bg-black px-3 py-1.5 text-[10px] sm:text-[11px]">
          <div className="flex items-center gap-3">
            <span className="bg-white px-2 py-0.5 font-semibold text-black">
              {vimMode}
            </span>
            <span className="truncate text-white/65">
              ~/lab/src/genomics/GeneDossier.tsx
            </span>
          </div>
          <div className="flex items-center gap-4 text-white/45">
            <span className="hidden sm:inline">utf-8 · tsx</span>
            <button
              type="button"
              onClick={triggerWarp}
              className="text-white/85 underline underline-offset-4 hover:text-white"
            >
              enter portal [↵]
            </button>
          </div>
        </div>

        {/* Command line */}
        <div className="flex h-6 items-center px-3 text-[11px] text-white/70">
          {cmdLine || "-- INSERT --"}
        </div>
      </div>
    </div>
  );
}
