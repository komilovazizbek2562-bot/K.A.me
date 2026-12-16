import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Layers, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, INTEREST_NODES, PERSONAL_INFO } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Interactive storytelling About section featuring editorial narrative chapters
 * paired with a live interactive Interest Constellation & Identity Matrix.
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeInterestId, setActiveInterestId] = useState<string>(INTEREST_NODES[0].id);
  const reducedMotion = useReducedMotion();

  const activeInterest =
    INTEREST_NODES.find((node) => node.id === activeInterestId) ?? INTEREST_NODES[0];

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32 lg:py-36"
    >
      <div className="hairline-gradient mx-auto mb-20 max-w-6xl opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Narrative storytelling */}
          <div className="lg:col-span-6">
            <div className="about-reveal mb-5 inline-flex items-center gap-2.5 rounded-full border border-blue-400/20 bg-blue-500/10 px-3.5 py-1.5">
              <Compass className="h-3.5 w-3.5 text-blue-400" />
              <span className="font-mono-tech text-[11px] tracking-[0.2em] text-blue-200 uppercase">
                01 // About Me
              </span>
            </div>

            <h2 className="about-reveal font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
              {ABOUT_CONTENT.headline}
            </h2>

            <div className="mt-8 space-y-6">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <div
                  key={idx}
                  className="about-reveal group relative border-l border-white/10 pl-5 transition-colors duration-300 hover:border-blue-400/60"
                >
                  <span className="font-mono-tech mb-1.5 block text-[10px] tracking-[0.2em] text-white/35">
                    CHAPTER 0{idx + 1}
                  </span>
                  <p className="text-base leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-white sm:text-lg">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>

            {/* Honest identity profile */}
            <div className="about-reveal mt-10 glass-panel rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-white/45 uppercase">
                    Developer Profile
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.fullName}
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[10px] tracking-wider text-emerald-300 uppercase">
                  Continuous Learner
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {PERSONAL_INFO.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/75"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Interactive Curiosity Console */}
          <div className="about-reveal lg:col-span-6 lg:flex lg:items-center">
            <div className="glass-panel relative flex w-full flex-col gap-6 overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-600/18 blur-[90px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-violet-600/15 blur-[90px]"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-blue-400" />
                    <span className="font-mono-tech text-xs tracking-[0.18em] text-white/60 uppercase">
                      Interactive Focus Matrix
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-white/40">
                    SELECT A DOMAIN
                  </span>
                </div>

                {/* Interest Selector Grid */}
                <div
                  role="tablist"
                  aria-label="Areas of technical interest"
                  className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                >
                  {INTEREST_NODES.map((node) => {
                    const isSelected = node.id === activeInterest.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveInterestId(node.id)}
                        className={`group flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 ${
                          isSelected
                            ? 'border-blue-400/50 bg-gradient-to-r from-blue-500/20 to-violet-500/15 text-white shadow-[0_0_24px_-8px_rgba(59,130,246,0.5)]'
                            : 'border-white/8 bg-white/[0.025] text-white/65 hover:border-white/20 hover:bg-white/[0.05] hover:text-white'
                        }`}
                      >
                        <span className="text-sm font-medium">{node.label}</span>
                        <span
                          className={`h-2 w-2 rounded-full transition-all duration-300 ${
                            isSelected
                              ? 'scale-110 bg-blue-400 shadow-[0_0_10px_#60a5fa]'
                              : 'bg-white/20 group-hover:bg-white/50'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Focus Display */}
              <div
                key={activeInterest.id}
                role="tabpanel"
                className="relative z-10 mt-6 rounded-2xl border border-white/10 bg-[#05070e]/75 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.16em] text-blue-300 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    {activeInterest.focusArea}
                  </span>
                  <span className="font-mono-tech text-[10px] text-white/40">EXPLORATION</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
                  {activeInterest.label}
                </h3>
                <p className="mt-1 text-xs font-medium text-violet-300/90">
                  {activeInterest.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                  {activeInterest.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

