import { useEffect, useState } from 'react';
import { CheckCircle2, Code2, ExternalLink, Info, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisualStage } from './ProjectVisualStage';
import { MagneticButton } from './MagneticButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Detailed case-study modal for each featured project.
 * Preserves honest placeholder status without fabricated live links.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [notice, setNotice] = useState<string>('');

  useEffect(() => {
    setNotice('');
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 lg:p-8"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-[#040509]/85 backdrop-blur-xl"
      />

      {/* Modal Container */}
      <div className="glass-panel relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#090c16]/95 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.85)] sm:p-8">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-tech text-xs tracking-[0.2em] text-blue-400 uppercase">
                Project {project.index}
              </span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span className="font-mono-tech text-xs text-white/60">{project.category}</span>
              <span className="rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] text-blue-200 uppercase">
                {project.status}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-blue-400/45 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Enlarged Interactive Visual Stage */}
        <div className="group mt-6 h-60 w-full overflow-hidden rounded-2xl border border-white/10 sm:h-80">
          <ProjectVisualStage variant={project.visualVariant} />
        </div>

        {/* Overview & Highlights */}
        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-12">
          <div className="md:col-span-7">
            <h4 className="font-mono-tech text-[11px] tracking-[0.2em] text-white/45 uppercase">
              Concept Overview
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              {project.description}
            </p>

            <h4 className="mt-6 font-mono-tech text-[11px] tracking-[0.2em] text-white/45 uppercase">
              What Was Explored
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/75">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:col-span-5">
            <div>
              <h4 className="font-mono-tech text-[11px] tracking-[0.2em] text-white/45 uppercase">
                Technologies &amp; Focus
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <MagneticButton
                variant="primary"
                className="w-full justify-between px-5 py-3 text-xs"
                onClick={() =>
                  setNotice(
                    `${project.title}: Live URL placeholder — ready to link when hosted.`
                  )
                }
              >
                <span>{project.demoPlaceholderLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                className="w-full justify-between px-5 py-3 text-xs"
                onClick={() =>
                  setNotice(
                    `${project.title}: Repository link placeholder — awaiting public GitHub URL.`
                  )
                }
              >
                <span>{project.repoPlaceholderLabel}</span>
                <Code2 className="h-3.5 w-3.5 text-blue-400" />
              </MagneticButton>

              {notice ? (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 p-3 text-xs text-blue-100"
                >
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-300" />
                  <span>{notice}</span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

