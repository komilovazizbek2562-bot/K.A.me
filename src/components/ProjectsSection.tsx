import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectVisualStage } from './ProjectVisualStage';
import { ProjectModal } from './ProjectModal';
import { MagneticButton } from './MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Featured projects showcase with large interactive visual stages,
 * hover transformations, technology tags, and detailed modal previews.
 */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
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
    <section id="projects" ref={sectionRef} className="relative py-24 sm:py-32 lg:py-36">
      <div className="hairline-gradient mx-auto mb-20 max-w-6xl opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5">
              <FolderGit2 className="h-3.5 w-3.5 text-blue-400" />
              <span className="font-mono-tech text-[11px] tracking-[0.2em] text-blue-200 uppercase">
                03 // Featured Projects
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Selected Concepts &amp; Builds.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
            Personal concepts and experimental builds across web development, UI/UX design,
            3D graphics, and C# game mechanics.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              data-cursor="project"
              data-cursor-label="VIEW"
              className="project-card-reveal group glass-panel glass-panel-hover relative flex flex-col overflow-hidden rounded-3xl p-4 sm:p-5"
            >
              {/* Visual Preview Stage */}
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Open details for ${project.title}`}
                className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 sm:h-72"
              >
                <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                  <ProjectVisualStage variant={project.visualVariant} compact />
                </div>

                {/* Floating index badge */}
                <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full border border-white/15 bg-[#05060a]/80 px-3 py-1 font-mono-tech text-[11px] text-white/85 backdrop-blur-md">
                  {project.index}
                </span>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between px-1 pt-5 pb-2">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] tracking-[0.16em] text-blue-300/90 uppercase">
                      {project.category}
                    </span>
                    <span className="font-mono-tech text-[10px] text-white/45 uppercase">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white transition-colors duration-300 group-hover:text-blue-200 sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-mono-tech text-[11px] text-white/40">
                      PLACEHOLDER LINKS INSIDE
                    </span>
                    <MagneticButton
                      variant="secondary"
                      onClick={() => setActiveProject(project)}
                      className="px-5 py-2.5 text-xs"
                      cursorLabel="OPEN"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-blue-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}

