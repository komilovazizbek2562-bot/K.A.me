import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Compass, Route } from 'lucide-react';
import { JOURNEY_PHASES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal interactive Journey timeline.
 * Desktop uses pinned GSAP ScrollTrigger horizontal scrubbing + direct milestone selection.
 * Tablet/Mobile adapts to an ergonomic stepped horizontal card track.
 */
export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 160);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(900, getScrollAmount())}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              JOURNEY_PHASES.length - 1,
              Math.round(self.progress * (JOURNEY_PHASES.length - 1))
            );
            setActivePhaseIdx(idx);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        scrollTriggerRef.current = null;
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const handlePhaseSelect = (index: number) => {
    const clamped = Math.max(0, Math.min(JOURNEY_PHASES.length - 1, index));
    setActivePhaseIdx(clamped);

    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && scrollTriggerRef.current) {
      const st = scrollTriggerRef.current;
      const ratio = JOURNEY_PHASES.length > 1 ? clamped / (JOURNEY_PHASES.length - 1) : 0;
      const targetScroll = st.start + ratio * (st.end - st.start);
      window.scrollTo({
        top: targetScroll,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    const container = mobileTrackRef.current;
    if (!container) return;
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32 lg:flex lg:min-h-screen lg:flex-col lg:justify-start lg:pt-28 lg:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-[420px] w-[420px] rounded-full bg-violet-600/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5">
              <Route className="h-3.5 w-3.5 text-blue-400" />
              <span className="font-mono-tech text-[11px] tracking-[0.2em] text-blue-200 uppercase">
                04 // Experience &amp; Journey
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              An Evolving Path in Code.
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs text-white/55">
            <Compass className="h-4 w-4 text-blue-400" />
            <span className="font-mono-tech tracking-wider uppercase">
              Active Stage: {JOURNEY_PHASES[activePhaseIdx]?.phase}
            </span>
          </div>
        </div>

        {/* Interactive Phase Selector / Progress Bar */}
        <div className="mt-8">
          <div className="relative hidden h-[2px] w-full overflow-hidden rounded-full bg-white/10 lg:block">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {JOURNEY_PHASES.map((item, idx) => {
              const active = idx === activePhaseIdx;
              return (
                <button
                  key={item.phase}
                  type="button"
                  onClick={() => handlePhaseSelect(idx)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 ${
                    active
                      ? 'border-blue-400/50 bg-blue-500/20 text-white'
                      : 'border-white/10 bg-white/[0.025] text-white/55 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {item.phase}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Track */}
      <div className="relative z-10 mt-10 hidden lg:block">
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-7 px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {JOURNEY_PHASES.map((phase, idx) => {
            const isActive = idx === activePhaseIdx;
            return (
              <article
                key={phase.phase}
                className={`glass-panel relative flex w-[390px] shrink-0 flex-col justify-between rounded-3xl p-7 transition-all duration-500 ${
                  isActive
                    ? 'border-blue-400/45 bg-white/[0.05] shadow-[0_20px_60px_-20px_rgba(59,130,246,0.3)]'
                    : 'border-white/10 opacity-85 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs tracking-[0.2em] text-blue-400 uppercase">
                      {phase.phase}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isActive ? 'bg-blue-400 shadow-[0_0_12px_#60a5fa]' : 'bg-white/20'
                      }`}
                    />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-1 font-mono-tech text-xs text-violet-300/85">
                    {phase.focus}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    {phase.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {phase.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-white/75"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Tablet & Mobile Swipeable Horizontal Timeline */}
      <div className="relative z-10 mt-8 px-5 sm:px-8 lg:hidden">
        <div
          ref={mobileTrackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {JOURNEY_PHASES.map((phase, idx) => (
            <article
              key={phase.phase}
              onClick={() => setActivePhaseIdx(idx)}
              className={`glass-panel flex w-[85vw] max-w-md shrink-0 snap-center flex-col justify-between rounded-3xl p-6 transition-colors ${
                idx === activePhaseIdx ? 'border-blue-400/45' : 'border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-blue-400 uppercase">
                    {phase.phase}
                  </span>
                  <span className="font-mono-tech text-[10px] text-white/40">
                    0{idx + 1} / 0{JOURNEY_PHASES.length}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                  {phase.title}
                </h3>
                <p className="mt-1 font-mono-tech text-xs text-violet-300">{phase.focus}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {phase.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {phase.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-white/75"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handlePhaseSelect(activePhaseIdx - 1)}
            disabled={activePhaseIdx === 0}
            aria-label="Previous journey phase"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handlePhaseSelect(activePhaseIdx + 1)}
            disabled={activePhaseIdx === JOURNEY_PHASES.length - 1}
            aria-label="Next journey phase"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

