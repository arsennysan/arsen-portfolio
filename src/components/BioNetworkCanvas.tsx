"use client";

import { useEffect, useRef } from "react";

interface BioNode {
  x: number;
  y: number;
  z: number;
  label?: string;
  cluster: number;
}

/**
 * Monochrome Wireframe Genomic / Protein-Interaction Network + Live Signal Oscilloscope:
 * Adapted from the monochrome topographic map & waveform graph in the reference video
 * specifically to Arsen's Bioinformatics × Computational Biology × ML field.
 */
export function BioNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(rect.width, 320);
      h = Math.max(rect.height, 210);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Deterministic gene-network + double-helix wireframe nodes
    const LABELS = [
      "TP53",
      "BRCA1",
      "EGFR",
      "TCGA-32",
      "AlphaFold",
      "ClinVar",
      "GTEx",
      "UniProt",
      "DESeq2",
      "SHAP",
    ];

    const nodes: BioNode[] = [];
    // 28 helical nucleotide nodes (double strand)
    for (let i = 0; i < 28; i++) {
      const t = (i / 27) * Math.PI * 3.2;
      const y = (i / 27 - 0.5) * 2.1;
      const r = 0.58;
      nodes.push({
        x: Math.cos(t) * r,
        y,
        z: Math.sin(t) * r,
        label: i % 5 === 0 ? LABELS[Math.floor(i / 5) % LABELS.length] : undefined,
        cluster: 0,
      });
      nodes.push({
        x: Math.cos(t + Math.PI) * r,
        y,
        z: Math.sin(t + Math.PI) * r,
        label: i % 7 === 2 ? LABELS[(Math.floor(i / 7) + 5) % LABELS.length] : undefined,
        cluster: 1,
      });
    }

    // 26 orbiting pan-cancer cluster satellite nodes
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      const r = 1.05 + ((i * 37) % 10) * 0.055;
      const y = (((i * 19) % 20) / 20 - 0.5) * 1.9;
      nodes.push({
        x: Math.cos(a) * r,
        y,
        z: Math.sin(a) * r,
        cluster: 2,
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let t = 0;
    let rafId = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      t += 0.011;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      // Subtle technical dot-grid background
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      for (let gx = 18; gx < w; gx += 28) {
        for (let gy = 18; gy < h; gy += 28) {
          ctx.fillRect(gx, gy, 1, 1);
        }
      }

      // Project 3D genomic network + helix on left-center of canvas
      const cx = w * 0.36;
      const cy = h * 0.52;
      const scale = Math.min(w * 0.24, h * 0.42);
      const rotY = t * 0.55 + mouseX * 0.45;
      const rotX = 0.24 + mouseY * 0.22;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;
        const persp = 3.2 / (3.2 - z2);
        return {
          sx: cx + x1 * scale * persp,
          sy: cy + y2 * scale * persp,
          z: z2,
          label: n.label,
          cluster: n.cluster,
        };
      });

      // Draw helical strands & base-pair rungs
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 28; i++) {
        const a = projected[i * 2];
        const b = projected[i * 2 + 1];
        // Base pair bridge
        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();

        // Backbone links
        if (i < 27) {
          const aNext = projected[(i + 1) * 2];
          const bNext = projected[(i + 1) * 2 + 1];
          ctx.strokeStyle = "rgba(255,255,255,0.52)";
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(aNext.sx, aNext.sy);
          ctx.stroke();

          ctx.strokeStyle = "rgba(255,255,255,0.34)";
          ctx.beginPath();
          ctx.moveTo(b.sx, b.sy);
          ctx.lineTo(bNext.sx, bNext.sy);
          ctx.stroke();
        }
      }

      // Draw proximity PPI links between outer satellite nodes
      ctx.lineWidth = 0.65;
      for (let i = 56; i < projected.length; i++) {
        const p1 = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const p2 = projected[j];
          const d = Math.hypot(p1.sx - p2.sx, p1.sy - p2.sy);
          if (d < 68) {
            ctx.strokeStyle = `rgba(255,255,255,${((1 - d / 68) * 0.24).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.stroke();
          }
        }
      }

      // Draw crisp nodes & gene labels
      ctx.font = '10px "JetBrains Mono", monospace';
      projected.forEach((p, idx) => {
        const bright = Math.max(0.25, Math.min(1, (p.z + 1.4) / 2.4));
        ctx.fillStyle = `rgba(255,255,255,${bright.toFixed(2)})`;
        const r = p.cluster === 2 ? 1.5 : 2.1;
        ctx.fillRect(p.sx - r / 2, p.sy - r / 2, r, r);

        if (p.label && p.z > -0.15) {
          ctx.fillStyle = `rgba(255,255,255,${(bright * 0.72).toFixed(2)})`;
          ctx.fillText(p.label, p.sx + 6, p.sy + 3);
        }
        if (idx === 10) {
          // Subtle target reticle on TP53 focal node
          ctx.strokeStyle = "rgba(255,255,255,0.6)";
          ctx.strokeRect(p.sx - 6, p.sy - 6, 12, 12);
        }
      });

      // Top-right monochrome live signal oscilloscope box (mirrors 00:11–00:14)
      const boxW = Math.min(220, w * 0.34);
      const boxH = 74;
      const bx = w - boxW - 14;
      const by = 14;

      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, by, boxW, boxH);

      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText("RNA-SEQ SIGNAL // F1 0.95", bx + 8, by + 14);

      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let x = 0; x <= boxW - 16; x += 2) {
        const u = x / (boxW - 16);
        const wave =
          Math.sin(u * 14 - t * 3.4) * 10 +
          Math.sin(u * 31 + t * 1.9) * 5 +
          Math.exp(-Math.pow((u - ((t * 0.22) % 1)) * 11, 2)) * -18;
        const px = bx + 8 + x;
        const py = by + 48 + wave * 0.65;
        if (x === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Right-hand telemetry readout table (mirrors junctions / paths / reached in 00:12)
      const tx = bx;
      const ty = by + boxH + 18;
      const stats = [
        ["cohorts", "32 TCGA"],
        ["databases", "8 APIs"],
        ["macro-f1", "0.950"],
        ["projects", "6 live"],
      ];
      ctx.font = '10px "JetBrains Mono", monospace';
      stats.forEach(([k, v], i) => {
        ctx.fillStyle = "rgba(255,255,255,0.38)";
        ctx.fillText(k, tx, ty + i * 16);
        ctx.fillStyle = "rgba(255,255,255,0.82)";
        ctx.fillText(v, tx + boxW - ctx.measureText(v).width, ty + i * 16);
      });

      // Bottom-left coordinate readout
      ctx.fillStyle = "rgba(255,255,255,0.38)";
      ctx.fillText("gene_network · 82 nodes · 51.17°N 71.45°E", 14, h - 12);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="relative h-[190px] w-full shrink-0 overflow-hidden border border-white/[0.12] bg-black sm:h-[220px]">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
