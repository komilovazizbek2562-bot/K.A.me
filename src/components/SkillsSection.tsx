import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Bot,
  Box,
  Braces,
  Code2,
  Cpu,
  Crosshair,
  Database,
  Gamepad2,
  Globe,
  Layers,
  Layout,
  Monitor,
  Orbit,
  Palette,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wand2,
  Workflow,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function renderSkillIcon(iconKey: string) {
  const iconClass = 'h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3';
  switch (iconKey) {
    case 'code':
      return <Code2 className={iconClass} />;
    case 'palette':
      return <Palette className={iconClass} />;
    case 'sparkles':
      return <Sparkles className={iconClass} />;
    case 'layout':
      return <Layout className={iconClass} />;
    case 'shield':
      return <ShieldCheck className={iconClass} />;
    case 'database':
      return <Database className={iconClass} />;
    case 'terminal':
      return <Terminal className={iconClass} />;
    case 'layers':
      return <Layers className={iconClass} />;
    case 'braces':
      return <Braces className={iconClass} />;
    case 'cpu':
      return <Cpu className={iconClass} />;
    case 'gamepad':
      return <Gamepad2 className={iconClass} />;
    case 'globe':
      return <Globe className={iconClass} />;
    case 'box':
      return <Box className={iconClass} />;
    case 'wand':
      return <Wand2 className={iconClass} />;
    case 'orbit':
      return <Orbit className={iconClass} />;
    case 'crosshair':
      return <Crosshair className={iconClass} />;
    case 'zap':
      return <Zap className={iconClass} />;
    case 'bot':
      return <Bot className={iconClass} />;
    case 'monitor':
      return <Monitor className={iconClass} />;
    case 'workflow':
    default:
      return <Workflow className={iconClass} />;
  }
}

/**
 * Interactive technology showcase categorized across the 5 required domains.
 * Intentionally avoids fabricated skill percentages or expert claims.
 */
export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const reducedMotion = useReducedMotion();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-card-animate',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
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
  }, [reducedMotion, selectedCategory]);

  return (
    <section id="skills" ref={sectionRef} className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/8 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5">
              <Cpu className="h-3.5 w-3.5 text-violet-300" />
              <span className="font-mono-tech text-[11px] tracking-[0.2em] text-violet-200 uppercase">
                02 // Skills &amp; Technologies
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Tools I Explore &amp; Build With.
            </h2>
            <p className="mt-4 text-base text-white/65 sm:text-lg">
              Every project is an opportunity to learn deeply — combining core programming
              fundamentals, modern web interfaces, 3D creative tech, and AI-assisted workflows.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 ${
                selectedCategory === 'all'
                  ? 'border-blue-400/50 bg-blue-500/20 text-white shadow-[0_0_20px_-6px_rgba(59,130,246,0.5)]'
                  : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 ${
                  selectedCategory === category.id
                    ? 'border-blue-400/50 bg-blue-500/20 text-white shadow-[0_0_20px_-6px_rgba(59,130,246,0.5)]'
                    : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        {/* Category Bento Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, catIdx) => {
            const accentBadge =
              category.accent === 'violet'
                ? 'border-violet-400/30 bg-violet-500/12 text-violet-300'
                : category.accent === 'cyan'
                  ? 'border-cyan-400/30 bg-cyan-500/12 text-cyan-300'
                  : 'border-blue-400/30 bg-blue-500/12 text-blue-300';

            const spanClass =
              selectedCategory === 'all' && catIdx === 0
                ? 'md:col-span-2 lg:col-span-2'
                : selectedCategory !== 'all'
                  ? 'md:col-span-2 lg:col-span-3'
                  : '';

            return (
              <article
                key={category.id}
                className={`skill-card-animate glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7 ${spanClass}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-block rounded-full border px-3 py-1 font-mono-tech text-[10px] tracking-[0.16em] uppercase ${accentBadge}`}
                    >
                      0{SKILL_CATEGORIES.findIndex((c) => c.id === category.id) + 1} // Stack
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/60">{category.subtitle}</p>
                  </div>
                </div>

                <div
                  className={`mt-6 grid gap-3 ${
                    selectedCategory !== 'all'
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                      : catIdx === 0
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1'
                  }`}
                >
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex items-start gap-3.5 rounded-2xl border border-white/8 bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-blue-400/35 hover:bg-white/[0.055]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080b14] text-blue-400 transition-colors duration-300 group-hover:border-blue-400/40 group-hover:text-cyan-300">
                        {renderSkillIcon(item.iconKey)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white/95">{item.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-white/55">{item.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

