"use client";

import { useCallback, useState } from "react";
import type { Project } from "@/data/projects";
import { NeovimIntroStage } from "./NeovimIntroStage";
import { TerminalWorkspace } from "./TerminalWorkspace";
import { WireframeHandsHud } from "./WireframeHandsHud";
import { ProjectModal } from "./ProjectModal";

export function PortfolioApp() {
  const [stage, setStage] = useState<"intro" | "workspace">("intro");
  const [introKey, setIntroKey] = useState(0);
  const [activeKey, setActiveKey] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleKeystroke = useCallback((k: string) => {
    setActiveKey(k);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setStage("workspace");
    setActiveKey("");
  }, []);

  const handleReplayIntro = useCallback(() => {
    setStage("intro");
    setIntroKey((n) => n + 1);
  }, []);

  return (
    <div className="flex min-h-screen flex-col justify-between bg-black text-[#E8E8E8] lg:h-screen lg:overflow-hidden">
      {/* Top Minimal Monochrome Bar (mirrors pavanjoshi.dev / github) */}
      <header className="z-30 flex h-11 shrink-0 items-center justify-between border-b border-white/[0.1] bg-black px-4 font-mono-quiet text-xs sm:px-6">
        <button
          type="button"
          onClick={() => setStage("workspace")}
          className="flex items-center gap-2 text-white/90 transition-opacity hover:opacity-75"
        >
          <span className="inline-flex h-4 w-4 items-center justify-center border border-white/70 bg-white text-[9px] font-bold text-black">
            A
          </span>
          <span>arsen.bio</span>
        </button>

        <div className="flex items-center gap-5 text-[11px] text-white/60">
          {stage === "intro" ? (
            <button
              type="button"
              onClick={handleIntroComplete}
              className="text-white/85 hover:text-white"
            >
              skip intro [↵]
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReplayIntro}
              className="hidden hover:text-white sm:inline"
            >
              neovim intro
            </button>
          )}
          <a
            href="https://github.com/arsennysan"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            github
          </a>
        </div>
      </header>

      {/* Center Stage: Act I (Neovim + Hyperspace Portal) -> Act II (Minimap + Terminal Workspace) */}
      {stage === "intro" ? (
        <NeovimIntroStage
          key={`intro-${introKey}`}
          onKeystroke={handleKeystroke}
          onComplete={handleIntroComplete}
        />
      ) : (
        <TerminalWorkspace
          onSelectProject={setSelectedProject}
          onReplayIntro={handleReplayIntro}
          onKeystroke={handleKeystroke}
        />
      )}

      {/* Persistent Bottom Wireframe Hands + Live QWERTY Keyboard HUD */}
      <WireframeHandsHud
        activeKey={activeKey}
        leftCaption="// genomics, machine learning, open science."
        rightHint={stage === "intro" ? "Enter [↵]" : "Replay Intro"}
        onRightAction={
          stage === "intro" ? handleIntroComplete : handleReplayIntro
        }
      />

      {/* Crisp Monochrome Terminal Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
