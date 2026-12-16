import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Custom dual-layer interactive cursor and ambient mouse-following spotlight.
 * Automatically disables on touch pointers or when prefers-reduced-motion is active.
 */
export function InteractiveCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const active = finePointer && !reducedMotion;
    setEnabled(active);

    if (active) {
      document.body.classList.add('has-custom-cursor');
    } else {
      document.body.classList.remove('has-custom-cursor');
    }

    return () => {
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const moveGlowX = gsap.quickTo(glow, 'x', { duration: 0.65, ease: 'power2.out' });
    const moveGlowY = gsap.quickTo(glow, 'y', { duration: 0.65, ease: 'power2.out' });

    const onPointerMove = (e: PointerEvent) => {
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);
      moveGlowX(e.clientX);
      moveGlowY(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        'a, button, input, textarea, select, [data-cursor]'
      ) as HTMLElement | null;

      if (interactiveEl) {
        setIsInteractive(true);
        setCursorLabel(interactiveEl.dataset.cursorLabel ?? '');
      } else {
        setIsInteractive(false);
        setCursorLabel('');
      }
    };

    const onPointerDown = () => setIsPressed(true);
    const onPointerUp = () => setIsPressed(false);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Atmospheric mouse-following light */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.09) 0%, rgba(139,92,246,0.04) 40%, rgba(5,6,10,0) 70%)',
        }}
      />

      {/* Outer trailing ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[90] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          cursorLabel
            ? 'h-16 w-16 border-blue-400/70 bg-blue-500/15 backdrop-blur-sm'
            : isInteractive
              ? 'h-11 w-11 border-blue-400/60 bg-blue-500/10'
              : 'h-8 w-8 border-white/25 bg-transparent'
        } ${isPressed ? 'scale-90' : 'scale-100'}`}
      >
        {cursorLabel ? (
          <span className="font-mono-tech text-[10px] tracking-[0.14em] text-white uppercase">
            {cursorLabel}
          </span>
        ) : null}
      </div>

      {/* Inner precision dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[91] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150 ${
          cursorLabel
            ? 'scale-0 bg-blue-400'
            : isInteractive
              ? 'scale-125 bg-blue-400'
              : 'scale-100 bg-white'
        }`}
      />
    </>
  );
}

