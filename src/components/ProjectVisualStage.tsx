import { useEffect, useRef } from 'react';
import { BookOpen, Lock, Database, UtensilsCrossed, Sparkles, Crosshair, Layers } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectVisualStageProps {
  variant: 'englishway' | 'sofra' | 'portfolio' | 'gamedev';
  compact?: boolean;
}

/**
 * Bespoke interactive architectural & canvas visual stage for each featured project.
 * Ensures crisp high-DPI rendering, zero external broken images, and hover depth.
 */
export function ProjectVisualStage({ variant, compact = false }: ProjectVisualStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (variant !== 'portfolio' && variant !== 'gamedev') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawPortfolio = (w: number, h: number, t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Deep radial gradient core
      const bgGrad = ctx.createRadialGradient(w * 0.55, h * 0.45, 10, w * 0.5, h * 0.5, w * 0.65);
      bgGrad.addColorStop(0, 'rgba(59, 130, 246, 0.22)');
      bgGrad.addColorStop(0.5, 'rgba(139, 92, 246, 0.10)');
      bgGrad.addColorStop(1, 'rgba(5, 6, 10, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Kinetic wireframe ribbons
      const cx = w * 0.52;
      const cy = h * 0.5;
      const rings = 14;

      for (let i = 0; i < rings; i++) {
        const progress = i / rings;
        const radius = Math.min(w, h) * (0.14 + progress * 0.28);
        const angleOffset = t * 0.5 + progress * Math.PI * 0.9;

        ctx.beginPath();
        for (let a = 0; a <= 64; a++) {
          const theta = (a / 64) * Math.PI * 2;
          const wave = Math.sin(theta * 3 + angleOffset) * 10 * (1 - progress * 0.4);
          const rx = cx + Math.cos(theta) * (radius + wave);
          const ry = cy + Math.sin(theta) * (radius * 0.62 + wave * 0.6);
          if (a === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(96, 165, 250, ${0.14 + (1 - progress) * 0.28})`
            : `rgba(167, 139, 250, ${0.12 + (1 - progress) * 0.22})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const drawGameDev = (w: number, h: number, t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Perspective tactical grid
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.14)';
      ctx.lineWidth = 1;
      const horizonY = h * 0.46;
      const centerX = w * 0.5;

      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX + i * 18, horizonY);
        ctx.lineTo(centerX + i * 120, h);
        ctx.stroke();
      }

      for (let r = 1; r <= 7; r++) {
        const y = horizonY + Math.pow(r / 7, 1.7) * (h - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Sweeping tactical scan beam
      const sweepX = ((Math.sin(t * 0.8) + 1) * 0.5) * w;
      const beamGrad = ctx.createLinearGradient(sweepX - 80, 0, sweepX + 80, 0);
      beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      beamGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.16)');
      beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(sweepX - 80, 0, 160, h);

      // Geometric radar nodes
      const nodes = [
        [0.32, 0.36],
        [0.64, 0.33],
        [0.5, 0.54],
      ];
      nodes.forEach(([nx, ny], idx) => {
        const px = w * nx;
        const py = h * ny + Math.sin(t * 1.4 + idx) * 4;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = idx === 2 ? '#60a5fa' : '#a78bfa';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 14 + Math.sin(t * 2 + idx) * 3, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.35)';
        ctx.stroke();
      });
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      if (variant === 'portfolio') {
        drawPortfolio(rect.width, rect.height, time);
      } else {
        drawGameDev(rect.width, rect.height, time);
      }

      if (!reducedMotion) {
        time += 0.016;
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [variant, reducedMotion]);

  if (variant === 'englishway') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#070a12] p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[80px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-violet-600/15 blur-[80px]"
        />

        {/* Mocked Spatial UI Architecture */}
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1">
              <BookOpen className="h-3.5 w-3.5 text-blue-400" />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-blue-200 uppercase">
                EnglishWay Concept UI
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-blue-400/70" />
            </div>
          </div>

          <div className={`grid gap-3 ${compact ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {/* Auth module preview */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Lock className="h-4 w-4" />
                </span>
                <span className="font-mono-tech text-[10px] text-white/40">AUTH MODULE</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-3/4 rounded-full bg-white/20" />
                <div className="h-2 w-1/2 rounded-full bg-white/10" />
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-5 w-16 rounded-md bg-blue-500/25 border border-blue-400/30" />
                <span className="h-5 w-12 rounded-md bg-white/[0.06]" />
              </div>
            </div>

            {/* Database learning track preview */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md transition-transform duration-500 group-hover:translate-y-1">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                  <Database className="h-4 w-4" />
                </span>
                <span className="font-mono-tech text-[10px] text-white/40">DB TRACKER</span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="h-1.5 w-16 rounded-full bg-white/25" />
                  <span className="h-1.5 w-8 rounded-full bg-blue-400/60" />
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="h-1.5 w-20 rounded-full bg-white/15" />
                  <span className="h-1.5 w-6 rounded-full bg-violet-400/60" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] text-white/45">
            <span>STRUCTURED LESSONS + SESSION STATE</span>
            <span className="text-blue-400">CONCEPT 01</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'sofra') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#07080d] p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/3 h-64 w-64 rounded-full bg-cyan-500/15 blur-[80px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-0 h-60 w-60 rounded-full bg-blue-600/20 blur-[80px]"
        />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className={`flex items-center justify-between ${compact ? 'pr-12' : ''}`}>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1">
              <UtensilsCrossed className="h-3.5 w-3.5 text-cyan-300" />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-cyan-200 uppercase">
                Sofra Menu System
              </span>
            </div>
            {!compact ? (
              <span className="font-mono-tech text-[10px] tracking-[0.15em] text-white/40">
                DIGITAL ORDERING
              </span>
            ) : null}
          </div>

          {/* Sleek floating menu cards */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {['Signature', 'Artisan', 'Desserts'].map((category, idx) => (
              <div
                key={category}
                className={`rounded-2xl border p-3.5 transition-all duration-500 ${
                  idx === 1
                    ? 'border-cyan-400/35 bg-gradient-to-b from-cyan-500/15 to-white/[0.02] group-hover:-translate-y-1.5'
                    : 'border-white/10 bg-white/[0.025] group-hover:translate-y-0.5'
                }`}
              >
                <div className="mb-3 h-10 w-full rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/5" />
                <p className="font-display text-xs font-semibold text-white/90">{category}</p>
                <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/15" />
                <div className="mt-3 flex items-center justify-between">
                  <span className="h-1.5 w-7 rounded-full bg-cyan-400/70" />
                  <span className="h-4 w-4 rounded-full border border-white/20 bg-white/5" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] text-white/45">
            <span>CURATED COURSES · TABLE ORDER FLOW</span>
            <span className="text-cyan-300">CONCEPT 02</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'portfolio') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#06070d]">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
          <div className={`flex items-center justify-between ${compact ? 'pr-12' : ''}`}>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-violet-200 uppercase">
                WebGL + Motion
              </span>
            </div>
            {!compact ? (
              <span className="font-mono-tech text-[10px] text-white/45">THREE.JS + GSAP</span>
            ) : null}
          </div>

          <div className="mx-auto my-auto flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-xl shadow-[0_0_40px_rgba(139,92,246,0.25)] transition-transform duration-500 group-hover:scale-110">
              <Layers className="h-7 w-7 text-blue-300" />
            </div>
            <span className="mt-3 font-display text-sm font-semibold tracking-[0.22em] text-white/90">
              SHAHJAHON // SPACE
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] text-white/45">
            <span>INTERACTIVE SPATIAL EXPERIENCE</span>
            <span className="text-violet-300">CONCEPT 03</span>
          </div>
        </div>
      </div>
    );
  }

  // gamedev
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#05080f]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
        <div className={`flex items-center justify-between ${compact ? 'pr-12' : ''}`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 backdrop-blur-md">
            <Crosshair className="h-3.5 w-3.5 text-blue-300" />
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-blue-200 uppercase">
              C# Tactical Prototype
            </span>
          </div>
          {!compact ? (
            <span className="font-mono-tech text-[10px] text-blue-300/70">TICK // REALTIME</span>
          ) : null}
        </div>

        {/* Center precision reticle */}
        <div className="pointer-events-none mx-auto my-auto flex items-center justify-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-blue-400/35 transition-transform duration-500 group-hover:scale-110">
            <div className="h-10 w-10 rounded-full border border-dashed border-violet-400/45" />
            <span className="absolute h-[1px] w-24 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />
            <span className="absolute h-24 w-[1px] bg-gradient-to-b from-transparent via-blue-400/60 to-transparent" />
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#38bdf8]" />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] text-white/45">
          <span>CS2-INSPIRED MOVEMENT & SYSTEMS</span>
          <span className="text-blue-300">CONCEPT 04</span>
        </div>
      </div>
    </div>
  );
}

