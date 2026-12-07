"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, RotateCcw } from "lucide-react";
import { PROJECTS, STACK_BARS, type Project } from "@/data/projects";
import { BioNetworkCanvas } from "./BioNetworkCanvas";

export type SectionId = "profile" | "works" | "stack" | "research" | "contact";

const SECTIONS: { id: SectionId; num: string; label: string; cmd: string }[] = [
  { id: "profile", num: "00", label: "profile", cmd: "fetch arsennysan" },
  { id: "works", num: "01", label: "works", cmd: "ls -la works/" },
  { id: "stack", num: "02", label: "stack", cmd: "./stack --inspect" },
  { id: "research", num: "03", label: "research", cmd: "cat research.log" },
  { id: "contact", num: "04", label: "contact", cmd: "sh contact.sh" },
];

interface TerminalWorkspaceProps {
  onSelectProject: (project: Project) => void;
  onReplayIntro: () => void;
  onKeystroke: (key: string) => void;
}

export function TerminalWorkspace({
  onSelectProject,
  onReplayIntro,
  onKeystroke,
}: TerminalWorkspaceProps) {
  const [activeSection, setActiveSection] = useState<SectionId>("profile");
  const [rayKey, setRayKey] = useState(0);
  const [selectedStackDomain, setSelectedStackDomain] = useState<string>("all");
  const [copied, setCopied] = useState(false);

  // Interactive CLI state for Contact view
  const [cliInput, setCliInput] = useState("");
  const [cliLog, setCliLog] = useState<string[]>([
    "arsen@bio ~/contact $ help",
    "commands: profile | works | stack | research | email | github | replay | clear",
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const switchSection = (id: SectionId) => {
    setActiveSection(id);
    setRayKey((k) => k + 1);
  };

  // Keyboard navigation (`1`-`5`, `j`/`k`, `ArrowDown`/`ArrowUp`) when not typing in CLI input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement === inputRef.current) return;
      const idx = SECTIONS.findIndex((s) => s.id === activeSection);
      if (e.key >= "1" && e.key <= "5") {
        switchSection(SECTIONS[Number(e.key) - 1].id);
      } else if (e.key === "j" || e.key === "ArrowDown") {
        switchSection(SECTIONS[(idx + 1) % SECTIONS.length].id);
      } else if (e.key === "k" || e.key === "ArrowUp") {
        switchSection(SECTIONS[(idx - 1 + SECTIONS.length) % SECTIONS.length].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("arsennysan2004@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:arsennysan2004@gmail.com";
    }
  };

  const handleCliSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = cliInput.trim();
    const cmd = raw.toLowerCase();
    if (!cmd) return;

    const nextLines = [...cliLog, `arsen@bio ~/contact $ ${raw}`];

    if (cmd === "clear") {
      setCliLog([]);
    } else if (cmd === "help") {
      nextLines.push(
        "commands: profile | works | stack | research | email | github | replay | clear"
      );
      setCliLog(nextLines);
    } else if (
      cmd === "profile" ||
      cmd === "works" ||
      cmd === "stack" ||
      cmd === "research"
    ) {
      switchSection(cmd);
      setCliLog(nextLines);
    } else if (cmd === "email") {
      handleCopyEmail();
      nextLines.push("copied -> arsennysan2004@gmail.com");
      setCliLog(nextLines);
    } else if (cmd === "github") {
      window.open("https://github.com/arsennysan", "_blank", "noopener,noreferrer");
      nextLines.push("opening https://github.com/arsennysan ...");
      setCliLog(nextLines);
    } else if (cmd === "replay") {
      onReplayIntro();
    } else {
      nextLines.push(`command not found: ${raw} (type 'help')`);
      setCliLog(nextLines);
    }
    setCliInput("");
  };

  const activeIdx = SECTIONS.findIndex((s) => s.id === activeSection);
  const rayStartY = 78 + activeIdx * 84;

  const filteredStack =
    selectedStackDomain === "all"
      ? STACK_BARS
      : STACK_BARS.filter((s) => s.domain === selectedStackDomain);

  return (
    <div className="relative mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col gap-4 overflow-hidden px-4 py-3 font-mono-quiet lg:flex-row lg:gap-6 lg:px-6">
      {/* Raycast Projection Beam Overlay (mirrors 00:16, 00:19, 00:22 beam from minimap -> terminal) */}
      <svg
        key={rayKey}
        aria-hidden="true"
        className="animate-ray-flash pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
        preserveAspectRatio="none"
      >
        <line
          x1="215"
          y1={rayStartY}
          x2="265"
          y2="24"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="215"
          y1={rayStartY + 42}
          x2="265"
          y2="92%"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
      </svg>

      {/* LEFT COLUMN: Interactive Minimap Filmstrip Spine (mirrors 00:11–00:25) */}
      <aside className="relative z-20 flex shrink-0 flex-col justify-between lg:w-[216px]">
        <div>
          {/* Mobile horizontal tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:hidden">
            {SECTIONS.map((sec) => {
              const active = sec.id === activeSection;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => switchSection(sec.id)}
                  className={`shrink-0 border px-2.5 py-1 text-[11px] transition-colors ${
                    active
                      ? "border-white bg-white font-semibold text-black"
                      : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
                  }`}
                >
                  {sec.num} {sec.label}
                </button>
              );
            })}
          </div>

          {/* Desktop vertical minimap cards with miniature previews + [AN] badge */}
          <div className="hidden flex-col gap-2.5 lg:flex">
            {SECTIONS.map((sec) => {
              const active = sec.id === activeSection;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => switchSection(sec.id)}
                  className={`group relative flex h-[74px] w-full flex-col justify-between overflow-hidden border p-2.5 text-left transition-all ${
                    active
                      ? "border-white bg-white/[0.06]"
                      : "border-white/[0.14] bg-black hover:border-white/45"
                  }`}
                >
                  {/* Subtle ASCII scatter dots along left edge of active minimap card */}
                  {active && (
                    <span className="pointer-events-none absolute right-2 top-2 h-1.5 w-1.5 bg-white" />
                  )}

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] ${
                        active ? "text-white" : "text-white/40"
                      }`}
                    >
                      {sec.num}
                    </span>
                    <span
                      className={`text-xs ${
                        active
                          ? "font-semibold text-white"
                          : "text-white/65 group-hover:text-white"
                      }`}
                    >
                      {sec.label}
                    </span>
                  </div>

                  {/* Miniature schematic preview inside each minimap tile */}
                  <div className="flex items-end justify-between">
                    <span className="truncate text-[9px] text-white/35">
                      $ {sec.cmd}
                    </span>
                    {sec.id === "profile" && (
                      <span className="border border-white/50 bg-white px-1 py-px text-[9px] font-bold leading-none text-black">
                        AN
                      </span>
                    )}
                    {sec.id === "works" && (
                      <span className="grid grid-cols-3 gap-0.5">
                        {Array.from({ length: 6 }).map((_, i) => (
                          <span
                            key={i}
                            className={`h-1.5 w-2 ${
                              active ? "bg-white/75" : "bg-white/25"
                            }`}
                          />
                        ))}
                      </span>
                    )}
                    {sec.id === "stack" && (
                      <span className="text-[8px] leading-none text-white/45">
                        ███░
                      </span>
                    )}
                    {sec.id === "research" && (
                      <span className="text-[8px] leading-none text-white/45">
                        F1:95
                      </span>
                    )}
                    {sec.id === "contact" && (
                      <span className="text-[8px] leading-none text-white/45">
                        &gt;_
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Left-bottom signature block (mirrors PAVAN JOSHI / timestamp in 00:11–00:24) */}
        <div className="mt-4 hidden border-t border-white/[0.12] pt-3 text-[10px] leading-relaxed text-white/45 lg:block">
          <div className="font-semibold tracking-wider text-white/90">
            ARSEN NYSAN
          </div>
          <div>computational biology · ml</div>
          <div className="mt-1 flex items-center justify-between text-[9px] text-white/35">
            <span>[1-5 / j / k]</span>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1 text-white/55 hover:text-white"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              intro
            </button>
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN STAGE: Dynamic Terminal & Visual Views */}
      <main
        key={activeSection}
        className="animate-terminal-in relative z-20 flex min-h-0 flex-1 flex-col justify-between overflow-y-auto border border-white/[0.12] bg-black p-4 sm:p-5"
      >
        {/* === VIEW 00: PROFILE (Wireframe Bio-Network + Fetch Terminal Readout) === */}
        {activeSection === "profile" && (
          <div className="flex flex-1 flex-col justify-between gap-5">
            <BioNetworkCanvas />

            <div className="space-y-4 text-xs leading-relaxed sm:text-[13px]">
              <div>
                <div className="text-white/45">arsen@bio ~</div>
                <p className="mt-1 max-w-2xl text-white/85">
                  Computational biologist &amp; software engineer building
                  genomic research platforms, pan-cancer ML pipelines (TCGA
                  RNA-seq), statistical figure suites, and multilingual AI
                  systems.
                </p>
              </div>

              <div>
                <div className="text-white/45">
                  arsen@bio ~ <span className="text-white">$ fetch arsennysan</span>
                </div>
                <div className="mt-1.5 grid max-w-xl grid-cols-[110px_1fr] gap-y-1 text-xs">
                  <span className="text-white/40">projects</span>
                  <span className="text-white/85">
                    6 shipped (3 bioinformatics · 3 ai-edtech)
                  </span>
                  <span className="text-white/40">databases</span>
                  <span className="text-white/85">
                    8 unified (AlphaFold, ClinVar, GTEx, UniProt, STRING)
                  </span>
                  <span className="text-white/40">tcga-ml</span>
                  <span className="text-white/85">
                    32 cancer types · 0.95 macro-F1 (CPTAC-3 / MET500)
                  </span>
                  <span className="text-white/40">languages</span>
                  <span className="text-white/85">EN · RU · KZ</span>
                </div>
              </div>

              <div>
                <div className="text-white/45">
                  arsen@bio ~ <span className="text-white">$ ls links/</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs">
                  <a
                    href="https://github.com/arsennysan"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                  >
                    github
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                  >
                    {copied ? "email (copied)" : "email"}
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSection("works")}
                    className="text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                  >
                    works/
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSection("research")}
                    className="text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                  >
                    research.log
                  </button>
                  <button
                    type="button"
                    onClick={() => switchSection("contact")}
                    className="text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                  >
                    contact.sh
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom status bar matching 00:13–00:15 */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-3 text-[10px] text-white/45">
              <div className="flex flex-wrap gap-6">
                <span>
                  <span className="block text-[9px] text-white/30">PROJECTS</span>
                  <span className="text-xs text-white">6</span>
                </span>
                <span>
                  <span className="block text-[9px] text-white/30">GENOMIC APIS</span>
                  <span className="text-xs text-white">8</span>
                </span>
                <span>
                  <span className="block text-[9px] text-white/30">TCGA COHORTS</span>
                  <span className="text-xs text-white">32</span>
                </span>
                <span>
                  <span className="block text-[9px] text-white/30">MACRO-F1</span>
                  <span className="text-xs text-white">0.95</span>
                </span>
                <span>
                  <span className="block text-[9px] text-white/30">STATUS</span>
                  <span className="text-xs text-white">online</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => switchSection("works")}
                className="border border-white/25 px-3 py-1 text-[11px] text-white transition-colors hover:bg-white hover:text-black"
              >
                open works/ →
              </button>
            </div>
          </div>
        )}

        {/* === VIEW 01: WORKS (6 Real Project Windows + Git Graph, mirrors 00:16–00:18) === */}
        {activeSection === "works" && (
          <div className="flex flex-1 flex-col justify-between gap-5">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-white/45">arsen@bio ~/works $ </span>
                  <span className="text-white">ls -la --previews</span>
                  <span className="ml-3 text-white/40">
                    # 6 shipped · click any card to inspect
                  </span>
                </div>
                <span className="text-[10px] text-white/40">
                  hover = full color
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {PROJECTS.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => onSelectProject(project)}
                    className="group flex cursor-pointer flex-col border border-white/[0.15] bg-black transition-colors hover:border-white"
                  >
                    {/* Mini terminal card title bar */}
                    <div className="flex items-center justify-between border-b border-white/[0.12] px-2.5 py-1.5 text-[10px]">
                      <span className="truncate text-white/85">
                        <span className="mr-1.5 text-white/40">
                          {project.index}
                        </span>
                        {project.title}
                      </span>
                      <span className="shrink-0 text-white/45">
                        [{project.metric}]
                      </span>
                    </div>

                    {/* Real captured screenshot: monochrome by default -> vibrant full color on hover! */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                      <img
                        src={project.previewImage}
                        alt={`${project.title} preview`}
                        className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-300 group-hover:scale-[1.03] group-hover:grayscale-0"
                      />
                    </div>

                    {/* Footer info + direct links */}
                    <div className="flex flex-1 flex-col justify-between gap-2 border-t border-white/[0.12] p-2.5">
                      <p className="line-clamp-2 text-[11px] leading-snug text-white/60 group-hover:text-white/85">
                        {project.tagline}
                      </p>
                      <div className="flex items-center justify-between pt-1 text-[10px]">
                        <span className="text-white/35">
                          {project.commitHash}
                        </span>
                        <div className="flex items-center gap-2.5">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-0.5 text-white underline underline-offset-2"
                            >
                              live
                              <ArrowUpRight className="h-2.5 w-2.5" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-0.5 text-white/60 hover:text-white"
                            >
                              <Github className="h-2.5 w-2.5" />
                              src
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Compact git log graph footer (mirrors 00:17) */}
            <div className="border-t border-white/[0.1] pt-3 text-[10px] text-white/45">
              <div>$ git log --graph --oneline -n 3</div>
              <div className="mt-1 space-y-0.5 text-white/65">
                <div>* a84f2c1 (HEAD -&gt; main) gene-dossier: 8 genomic APIs + trilingual Gemini</div>
                <div>* c31e9b4 oncotype-expr: 32 TCGA cohorts, 0.95 macro-F1 + SHAP</div>
                <div>* f07d4a8 plates: DESeq2 / edgeR volcano &amp; MA publication plots</div>
              </div>
            </div>
          </div>
        )}

        {/* === VIEW 02: STACK (ASCII Bar-Chart & Dependency Tree, mirrors 00:20–00:21) === */}
        {activeSection === "stack" && (
          <div className="flex flex-1 flex-col justify-between gap-6">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-white/45">arsen@bio ~/stack $ </span>
                  <span className="text-white">./stack --inspect</span>
                </div>
                <div className="flex gap-1.5 text-[10px]">
                  {["all", "bioinformatics", "frontend", "ai-edtech"].map(
                    (dom) => (
                      <button
                        key={dom}
                        type="button"
                        onClick={() => setSelectedStackDomain(dom)}
                        className={`border px-2 py-0.5 transition-colors ${
                          selectedStackDomain === dom
                            ? "border-white bg-white font-semibold text-black"
                            : "border-white/20 text-white/55 hover:border-white/50 hover:text-white"
                        }`}
                      >
                        {dom}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* ASCII Bar Chart */}
              <div className="space-y-3 border border-white/[0.12] p-4 text-xs">
                {filteredStack.map((item) => {
                  const filled = "█".repeat(item.level);
                  const empty = "░".repeat(10 - item.level);
                  return (
                    <div
                      key={item.name}
                      className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[200px_140px_1fr]"
                    >
                      <span className="text-white/85">{item.name}</span>
                      <span className="tracking-widest text-white">
                        {filled}
                        <span className="text-white/25">{empty}</span>
                      </span>
                      <span className="text-[11px] text-white/45">
                        -&gt; {item.usedIn.join(", ")}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Directory Tree */}
              <div className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                <div className="border border-white/[0.12] p-3.5">
                  <div className="text-white">bioinformatics/</div>
                  <div className="mt-2 space-y-1 text-[11px] text-white/60">
                    <div>├── TCGA RNA-seq</div>
                    <div>├── scikit-learn / SHAP</div>
                    <div>├── DESeq2 / edgeR</div>
                    <div>└── AlphaFold / ClinVar</div>
                  </div>
                </div>
                <div className="border border-white/[0.12] p-3.5">
                  <div className="text-white">engineering/</div>
                  <div className="mt-2 space-y-1 text-[11px] text-white/60">
                    <div>├── TypeScript / Next.js</div>
                    <div>├── React / Tailwind</div>
                    <div>├── Canvas / WebGL</div>
                    <div>└── Supabase / Vercel</div>
                  </div>
                </div>
                <div className="border border-white/[0.12] p-3.5">
                  <div className="text-white">applied-ai/</div>
                  <div className="mt-2 space-y-1 text-[11px] text-white/60">
                    <div>├── Domain RAG pipelines</div>
                    <div>├── Gemini synthesis</div>
                    <div>├── Kazakh / RU / EN</div>
                    <div>└── Virtual labs</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.1] pt-3 text-[10px] text-white/45">
              focus: bridging life sciences, machine learning, and crisp interactive software.
            </div>
          </div>
        )}

        {/* === VIEW 03: RESEARCH (Log + 3 Full-Color Flagship Previews, mirrors 00:23–00:24) === */}
        {activeSection === "research" && (
          <div className="flex flex-1 flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="text-xs">
                <span className="text-white/45">arsen@bio ~/research $ </span>
                <span className="text-white">cat research.log</span>
              </div>

              <div className="space-y-2 border-l border-white/25 pl-4 text-xs leading-relaxed text-white/75">
                <div>
                  <span className="text-white">2026 · Oncotype-Expr</span> —
                  Leakage-safe pan-cancer tissue-of-origin classifier trained on
                  32 TCGA RNA-seq tumor cohorts (macro-F1 0.95), validated on
                  external CPTAC-3 and MET500 metastatic mixtures.
                </div>
                <div>
                  <span className="text-white">2026 · Gene Dossier</span> —
                  Real-time federation of 8 public genomic &amp; proteomic APIs
                  with trilingual Gemini summaries for clinicians &amp; students.
                </div>
                <div>
                  <span className="text-white">2026 · Plates</span> —
                  Publication-grade statistical plots (Volcano, MA, PCA,
                  Kaplan–Meier) exported straight from raw biological tables.
                </div>
              </div>

              {/* 3 Full-Color Featured Research Cards (mirrors 00:24) */}
              <div className="grid grid-cols-1 gap-3.5 pt-2 md:grid-cols-3">
                {PROJECTS.slice(0, 3).map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => onSelectProject(proj)}
                    className="group cursor-pointer border border-white/20 bg-black transition-colors hover:border-white"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={proj.previewImage}
                        alt={proj.title}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="border-t border-white/15 p-2.5">
                      <div className="flex items-center justify-between text-xs text-white">
                        <span>{proj.title}</span>
                        <span className="text-[10px] text-white/50">
                          {proj.metric}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[10px] text-white/55">
                        {proj.tagline}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/[0.1] pt-3 text-[10px] text-white/45">
              click any research preview to open full highlights &amp; links.
            </div>
          </div>
        )}

        {/* === VIEW 04: CONTACT (Real Interactive Terminal Shell + Quick Actions) === */}
        {activeSection === "contact" && (
          <div className="flex flex-1 flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="text-xs">
                <span className="text-white/45">arsen@bio ~/contact $ </span>
                <span className="text-white">sh contact.sh</span>
              </div>

              <div className="flex flex-wrap gap-2.5 text-xs">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 bg-white px-4 py-2 font-semibold text-black transition-opacity hover:opacity-85"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      copied: arsennysan2004@gmail.com
                    </>
                  ) : (
                    <>
                      arsennysan2004@gmail.com
                      <Copy className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
                <a
                  href="https://github.com/arsennysan"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-2 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  <Github className="h-3.5 w-3.5" />
                  github.com/arsennysan
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-2 text-white/75 transition-colors hover:border-white hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  replay neovim intro
                </button>
              </div>

              {/* Real Interactive CLI Shell (lights up the wireframe hands below as you type!) */}
              <div
                onClick={() => inputRef.current?.focus()}
                className="min-h-[210px] cursor-text border border-white/[0.14] bg-black p-4 text-xs"
              >
                <div className="space-y-1.5 text-white/70">
                  {cliLog.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.startsWith("arsen@bio")
                          ? "text-white/45"
                          : "text-white/85"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleCliSubmit}
                  className="mt-3 flex items-center gap-2"
                >
                  <span className="shrink-0 text-white/45">
                    arsen@bio ~/contact $
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={cliInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCliInput(val);
                      const last = val.slice(-1);
                      if (last) onKeystroke(last);
                    }}
                    placeholder="type 'help', 'works', 'email', 'github'..."
                    aria-label="Terminal command input"
                    className="w-full bg-transparent text-white outline-none placeholder:text-white/25"
                  />
                </form>
              </div>
            </div>

            <div className="border-t border-white/[0.1] pt-3 text-[10px] text-white/45">
              tip: type here and watch the wireframe hands below mirror every keystroke.
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
