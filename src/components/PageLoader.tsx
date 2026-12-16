import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PageLoaderProps {
  onComplete: () => void;
}

/**
 * Brief architectural intro curtain that unveils the portfolio smoothly.
 */
export function PageLoader({ onComplete }: PageLoaderProps) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 680;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(onComplete, 380);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, onComplete]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060a] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'pointer-events-none opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-6 px-6">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6]" />
          <span className="font-display text-xl font-bold tracking-[0.34em] text-white sm:text-2xl">
            SHAHJAHON
          </span>
        </div>

        <div className="h-[1px] w-52 overflow-hidden rounded-full bg-white/10 sm:w-64">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex w-52 items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-white/45 sm:w-64">
          <span>INITIALIZING SPACE</span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  );
}

