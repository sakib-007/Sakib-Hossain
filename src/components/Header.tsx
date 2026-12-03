import React from 'react';
import { PERSONAL_INFO } from '../data/cvData';
import type { SectionId } from '../types';

interface HeaderProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'journey', label: 'Journey' },
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Writing & Work' },
];

const ExternalArrow = () => (
  <span
    className="text-[11px] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    aria-hidden="true"
  >
    ↗
  </span>
);

export const Header: React.FC<HeaderProps> = ({ activeSection, onSelectSection }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    onSelectSection(id);
  };

  return (
    <header className="w-full pt-5 sm:pt-6 px-5 sm:px-10 lg:px-12 flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-6 shrink-0 z-20">
      {/* Name + positioning */}
      <div className="flex flex-col min-w-0">
        <h1 className="font-display font-bold uppercase text-[3.1rem] sm:text-[4.5rem] md:text-[5rem] lg:text-[6.2rem] xl:text-[7.2rem] tracking-[-0.035em] leading-[0.84] text-ink">
          <a
            href="#journey"
            onClick={(e) => handleNav(e, 'journey')}
            className="hover:text-black transition-colors"
          >
            {PERSONAL_INFO.name}
          </a>
        </h1>
        <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:pl-1">
          <span className="text-[13px] sm:text-[14px] lg:text-[14.5px] uppercase tracking-[0.22em] font-bold text-accent">
            {PERSONAL_INFO.subtitle}
          </span>
          <span className="hidden sm:inline text-accent-mark text-xs font-bold" aria-hidden="true">·</span>
          <span className="text-[12px] uppercase tracking-[0.16em] font-medium text-neutral-600">
            {PERSONAL_INFO.location}
          </span>
        </p>
      </div>

      {/* Social links + section nav */}
      <div className="flex flex-wrap items-center md:items-start justify-between md:justify-end gap-x-5 gap-y-1 sm:gap-x-6 md:pt-1.5 md:shrink-0">
        <nav
          aria-label="Sections"
          className="order-1 md:order-2 flex flex-row md:flex-col items-center md:items-end gap-4 md:gap-1 text-[14px] sm:text-[14.5px]"
        >
          {NAV_ITEMS.map(({ id, label }) => {
            const active = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleNav(e, id)}
                className={`py-1.5 md:py-1 font-semibold tracking-tight whitespace-nowrap transition-colors underline-offset-[5px] decoration-2 ${
                  active
                    ? 'text-accent underline decoration-accent'
                    : 'text-neutral-800 hover:text-accent hover:underline decoration-neutral-300'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <span className="order-2 hidden md:block self-stretch border-r border-neutral-200 my-1" aria-hidden="true" />

        <div className="order-3 md:order-1 w-full md:w-auto flex flex-col items-start md:items-end gap-1 text-[13px] font-medium md:text-right">
          <div className="flex items-center gap-2 text-neutral-800">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              className="py-1.5 md:py-0.5 hover:text-accent transition-colors inline-flex items-center gap-1 font-semibold group"
            >
              LinkedIn
              <ExternalArrow />
            </a>
            <span className="text-neutral-300" aria-hidden="true">/</span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer me"
              className="py-1.5 md:py-0.5 hover:text-accent transition-colors inline-flex items-center gap-1 font-semibold group"
            >
              GitHub
              <ExternalArrow />
            </a>
          </div>
          <span className="hidden md:block text-[11px] text-neutral-500 font-mono tracking-wider">
            {PERSONAL_INFO.timezone}
          </span>
        </div>
      </div>
    </header>
  );
};
