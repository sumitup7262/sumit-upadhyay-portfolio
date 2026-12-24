import {useEffect, useState} from 'react';
import {ArrowUpRight, Check, ExternalLink, Github, X} from 'lucide-react';
import {type ProjectItem} from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/60 p-4 backdrop-blur-sm [-webkit-backdrop-filter:blur(6px)] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel-in relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white text-[#141918] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141918] shadow-md transition-transform duration-150 hover:scale-105 hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Preview Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#e7f1f8] via-[#f4f7f5] to-[#f8edf2]">
          {!imageFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-8 text-center">
              <span
                className="italic text-[#324653]"
                style={{fontFamily: 'var(--font-display)', fontSize: '1.75rem'}}
              >
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#5c6a66]">
            <span>{project.categoryLabel}</span>
            {project.year && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{project.semester}</span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-2.5 text-balance font-medium italic tracking-[-0.015em] text-[#141918]"
            style={{fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', lineHeight: 1.12}}
          >
            {project.title}
          </h2>

          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#3d4a46]">{project.overview}</p>

          <div className="mt-7 border-t border-[#e5e9e7] pt-6">
            <h3 className="text-[14px] font-semibold text-[#141918]">Key Highlights</h3>
            <ul className="mt-3.5 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#3d4a46]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#2c6e91]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-col gap-5 border-t border-[#e5e9e7] pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-[12px] font-medium text-[#5c6a66]">Role</div>
              <div className="mt-1 text-[14.5px] font-medium text-[#141918]">{project.role}</div>
              <div className="mt-3 text-[12px] font-medium text-[#5c6a66]">Built With</div>
              <div className="mt-1 text-[14px] text-[#3d4a46]">{project.stack.join(' · ')}</div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 rounded-full border border-[#cfd7d3] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141918] transition-colors hover:bg-[#f1f5f3]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 rounded-full border border-[#cfd7d3] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141918] transition-colors hover:bg-[#f1f5f3]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
              <a
                href="#contact"
                onClick={onClose}
                className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141918] px-6 py-3 text-[14px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#26302d]"
              >
                <span>
                  {project.githubUrl || project.liveDemoUrl
                    ? 'Discuss Project'
                    : 'Request Demo Link'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
