import React from 'react';
import { FEATURED_PROJECTS } from '../data/cvData';
import { useDialog } from '../hooks/useDialog';

interface WorkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WorkModal: React.FC<WorkModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useDialog<HTMLDivElement>(isOpen, onClose);
  if (!isOpen) return null;

  return (
    <div
      className="overlay-enter fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="featured-work-title"
        tabIndex={-1}
        className="relative w-full max-w-3xl max-h-[92vh] bg-white p-5 sm:p-8 shadow-2xl overflow-y-auto overscroll-contain focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 flex items-center justify-center text-neutral-500 hover:text-ink transition-colors text-xl cursor-pointer"
          aria-label="Close featured work"
        >
          <span aria-hidden="true">✕</span>
        </button>

        {FEATURED_PROJECTS.map((project) => (
          <div key={project.id}>
            <header className="pr-12 mb-5 pb-4 border-b border-neutral-200">
              <p className="text-[12px] uppercase tracking-[0.22em] font-bold text-accent">
                Featured work · {project.organization}
              </p>
              <h2
                id="featured-work-title"
                className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink mt-1"
              >
                {project.title}
              </h2>
              <p className="text-[14px] font-medium text-neutral-700 mt-1">{project.metric}</p>
            </header>

            {project.videoUrl && (
              <div className="w-full overflow-hidden border border-neutral-200 bg-neutral-950 aspect-video mb-5">
                <video
                  src={project.videoUrl}
                  poster={project.posterUrl}
                  controls
                  playsInline
                  preload="none"
                  className="w-full h-full object-contain"
                  aria-label={`${project.title} product walkthrough video`}
                >
                  Your browser does not support embedded videos.{' '}
                  <a href={project.link}>See {project.title} on GitHub</a>.
                </video>
              </div>
            )}

            <p className="text-[15px] text-neutral-800 leading-relaxed mb-4">{project.description}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-neutral-200">
              <ul className="flex flex-wrap gap-x-3 gap-y-1" aria-label="Topics">
                {project.tags.map((tag) => (
                  <li key={tag} className="text-[12px] text-neutral-600 uppercase tracking-wider">
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold bg-ink text-white hover:bg-accent transition-colors"
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
