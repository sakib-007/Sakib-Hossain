import React from 'react';
import { PERSONAL_INFO } from '../data/cvData';

interface HeaderProps {
  activeSection: 'journey' | 'about' | 'works';
  onSelectSection: (section: 'journey' | 'about' | 'works') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onSelectSection,
}) => {
  return (
    <header className="w-full pt-4 sm:pt-6 lg:pt-6 px-6 sm:px-10 lg:px-12 flex items-start justify-between select-none shrink-0 z-20">
      {/* Brand & Name Zone */}
      <div className="flex flex-col">
        <h1 className="font-display font-bold uppercase text-[3.25rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.2rem] xl:text-[7.2rem] tracking-[-0.04em] leading-[0.82] text-neutral-950">
          <button
            type="button"
            onClick={() => onSelectSection('journey')}
            className="text-left cursor-pointer focus:outline-none hover:text-black transition-colors uppercase"
            title="Return to Home / Journey"
          >
            {PERSONAL_INFO.name}
          </button>
        </h1>
        {/* Subtitle made larger, orange, with 21px left padding */}
        <div className="mt-2 sm:mt-2.5 flex items-center gap-2.5">
          <span
            className="pl-[21px] text-[13px] sm:text-[14px] lg:text-[14.5px] uppercase tracking-[0.24em] font-sans font-bold text-orange-600"
          >
            {PERSONAL_INFO.subtitle}
          </span>
          <span className="text-orange-400 text-xs font-bold" aria-hidden="true">·</span>
          <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.18em] font-sans font-medium text-neutral-500 hidden sm:inline">
            {PERSONAL_INFO.location}
          </span>
        </div>
      </div>

      {/* Top Right Navigation Zone: Vertical Navigation & Direct Links */}
      <div className="flex items-start gap-4 sm:gap-6 pt-1 sm:pt-1.5 shrink-0">
        {/* Direct LinkedIn & GitHub links */}
        <div className="flex flex-col items-end gap-1 text-[12px] sm:text-[13px] font-sans font-medium text-right pt-0.5">
          <div className="flex items-center gap-2 text-neutral-800">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors inline-flex items-center gap-1 font-semibold group"
              title="Sakib Hossain LinkedIn Profile"
            >
              <span>LinkedIn</span>
              <span className="text-[11px] opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true">↗</span>
            </a>
            <span className="text-neutral-300" aria-hidden="true">/</span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-600 transition-colors inline-flex items-center gap-1 font-semibold group"
              title="Sakib Hossain GitHub Profile"
            >
              <span>GitHub</span>
              <span className="text-[11px] opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true">↗</span>
            </a>
          </div>
          <span className="text-[10px] text-neutral-400 font-mono tracking-wider">Dhaka · UTC+6</span>
        </div>

        <span className="text-neutral-200 self-stretch border-r border-neutral-200/90 my-0.5" aria-hidden="true" />

        {/* Vertical Navigation (Journey, About Me, Selected Works) */}
        <nav
          aria-label="Portfolio sections"
          className="flex flex-col items-end gap-1.5 sm:gap-2 text-[13px] sm:text-[14.5px] font-sans text-right"
        >
          <button
            type="button"
            aria-current={activeSection === 'journey' ? 'page' : undefined}
            onClick={() => onSelectSection('journey')}
            className={`cursor-pointer transition-colors py-0.5 text-right font-semibold tracking-tight ${
              activeSection === 'journey'
                ? 'text-orange-600 underline decoration-orange-600 decoration-2 underline-offset-[5px]'
                : 'text-neutral-800 hover:text-orange-600'
            }`}
          >
            Journey
          </button>
          <button
            type="button"
            aria-current={activeSection === 'about' ? 'page' : undefined}
            onClick={() => onSelectSection('about')}
            className={`cursor-pointer transition-colors py-0.5 text-right font-semibold tracking-tight ${
              activeSection === 'about'
                ? 'text-orange-600 underline decoration-orange-600 decoration-2 underline-offset-[5px]'
                : 'text-neutral-800 hover:text-orange-600'
            }`}
          >
            About Me
          </button>
          <button
            type="button"
            aria-current={activeSection === 'works' ? 'page' : undefined}
            onClick={() => onSelectSection('works')}
            className={`cursor-pointer transition-colors py-0.5 text-right font-semibold tracking-tight ${
              activeSection === 'works'
                ? 'text-orange-600 underline decoration-orange-600 decoration-2 underline-offset-[5px]'
                : 'text-neutral-800 hover:text-orange-600'
            }`}
          >
            Selected Works
          </button>
        </nav>
      </div>
    </header>
  );
};

