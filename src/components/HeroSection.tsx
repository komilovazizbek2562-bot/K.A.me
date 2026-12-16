import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { HeroCanvas } from './HeroCanvas';
import { MagneticButton } from './MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  ready: boolean;
  onNavigate: (sectionId: string) => void;
}

/**
 * Hero section featuring Three.js interactive 3D core, animated gradient aura,
 * floating status badge, monumental typography, and dual magnetic CTAs.
 */
export function HeroSection({ ready, onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!ready || reducedMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-stagger',
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.09 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden pt-24 pb-24 sm:pt-28 sm:pb-24"
    >
      {/* Interactive Three.js 3D Scene */}
      <HeroCanvas />

      {/* Atmospheric gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-32 z-0 h-[420px] w-[420px] rounded-full bg-blue-600/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 z-0 h-[380px] w-[380px] rounded-full bg-violet-600/16 blur-[130px]"
      />

      {/* Architectural background grid */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 z-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
      />

      {/* Main Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* Floating availability status */}
          <div className="hero-stagger mb-5 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 backdrop-blur-xl animate-float-slow">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            </span>
            <span className="font-mono-tech text-[11px] tracking-[0.14em] text-white/85 uppercase sm:text-xs">
              {PERSONAL_INFO.statusText}
            </span>
          </div>

          {/* Identity lockup */}
          <div className="hero-stagger mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-display text-sm font-bold tracking-[0.28em] text-blue-400 uppercase sm:text-base">
              {PERSONAL_INFO.brandName}
            </span>
            <span aria-hidden="true" className="h-[1px] w-8 bg-white/25" />
            <span className="text-sm font-medium tracking-wide text-white/70 sm:text-base">
              {PERSONAL_INFO.shortRole}
            </span>
          </div>

          {/* Main Display Headline */}
          <h1 className="hero-stagger font-display text-[2.5rem] leading-[1.02] font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.65rem]">
            Building Digital Experiences{' '}
            <span className="text-gradient-electric">Beyond Imagination.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg lg:text-xl">
            {PERSONAL_INFO.heroSubtitle}
          </p>

          {/* Action buttons */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              onClick={() => onNavigate('projects')}
              cursorLabel="WORK"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={() => onNavigate('about')}
              cursorLabel="STORY"
            >
              <Sparkles className="h-4 w-4 text-blue-400" />
              <span>About Me</span>
            </MagneticButton>
          </div>

          {/* Subtle role telemetry strip */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/40 uppercase">
              Identity //
            </span>
            {PERSONAL_INFO.roles.map((role) => (
              <span
                key={role}
                className="rounded-full border border-white/8 bg-white/[0.025] px-3 py-1 text-xs text-white/65"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        className="group absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
      >
        <span className="font-mono-tech text-[10px] tracking-[0.26em] uppercase">Scroll</span>
        <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-1.5 w-1 rounded-full bg-blue-400 transition-transform duration-500 group-hover:translate-y-2.5" />
        </span>
        <ArrowDownRight className="sr-only" />
      </button>
    </section>
  );
}

