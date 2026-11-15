import React, { useEffect } from 'react';
import { FEATURED_PROJECTS } from '../data/cvData';

interface WorkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WorkModal: React.FC<WorkModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="featured-work-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-white p-6 sm:p-8 shadow-2xl border border-neutral-200 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-neutral-900 transition-colors p-2 text-xl font-light focus:outline-none cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        {/* Modal Header */}
        <div className="mb-5 pb-4 border-b border-neutral-200">
          <p className="text-[10px] uppercase tracking-[0.24em] font-sans font-bold text-orange-600">
            Featured Work
          </p>
          <h3
            id="featured-work-title"
            className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-neutral-950 mt-1"
          >
            QueryCourier
          </h3>
          <p className="text-xs text-neutral-600 mt-1">
            Open-source reporting and automated query dispatch utility by Sakib Hossain.
          </p>
        </div>

        {/* Featured Project & Video */}
        <div className="space-y-5">
          {FEATURED_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="p-4 sm:p-5 border border-neutral-200/90 bg-neutral-50/50 space-y-4"
            >
              {/* Video Demo Player */}
              {project.videoUrl && (
                <div className="w-full overflow-hidden border border-neutral-200 bg-neutral-950 aspect-video">
                  <video
                    src={project.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain"
                  >
                    Your browser does not support embedded videos.
                  </video>
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <h4 className="font-title text-lg sm:text-xl font-bold text-neutral-950">
                    {project.title}
                  </h4>
                  <span className="text-[11px] font-mono text-neutral-500 font-medium">
                    {project.period}
                  </span>
                </div>

                <div className="text-xs font-medium text-neutral-700 mb-2">
                  {project.organization} · <span className="font-semibold text-orange-600">{project.metric}</span>
                </div>

                <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-200/70">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-sans text-neutral-500 uppercase tracking-wider"
                      >
                        {tag} ·
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-neutral-950 hover:text-orange-600 hover:underline underline-offset-4 flex items-center gap-1 shrink-0 transition-colors"
                  >
                    <span>View on GitHub</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-neutral-200 flex justify-between items-center text-xs text-neutral-500">
          <span>Open-source repository &amp; product walkthrough.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold bg-neutral-900 text-white hover:bg-orange-600 transition-colors cursor-pointer"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
