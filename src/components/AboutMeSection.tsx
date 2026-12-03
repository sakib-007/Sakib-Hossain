import React from 'react';
import { ABOUT_ME_DATA, PERSONAL_INFO } from '../data/cvData';

export const AboutMeSection: React.FC = () => {
  const { openSource } = ABOUT_ME_DATA;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-enter w-full h-full flex flex-col justify-center py-2 sm:py-3 lg:py-1 max-w-2xl xl:max-w-3xl"
    >
      <p className="text-[12px] uppercase tracking-[0.22em] font-bold text-accent">
        {ABOUT_ME_DATA.sectionTitle}
      </p>
      <h2
        id="about-title"
        className="font-title text-2xl sm:text-3xl lg:text-[2rem] font-bold text-ink tracking-tight leading-tight mt-1"
      >
        {ABOUT_ME_DATA.subtitle}
      </h2>

      <div className="space-y-3 mt-3 mb-4">
        <p className="text-[15px] text-neutral-800 leading-[1.6]">{ABOUT_ME_DATA.careerParagraph}</p>
        <p className="text-[15px] text-neutral-800 leading-[1.6]">{ABOUT_ME_DATA.educationParagraph}</p>
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 mb-5" aria-label="Areas of focus">
        {ABOUT_ME_DATA.focus.map((f) => (
          <li key={f} className="text-[12px] uppercase tracking-[0.14em] font-semibold text-neutral-600 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-accent-mark" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      <article className="p-4 sm:p-5 border border-neutral-200 hover:border-ink transition-colors bg-neutral-50/60">
        <p className="text-[12px] uppercase tracking-[0.2em] font-bold text-accent mb-1.5">
          {openSource.sectionTitle}
        </p>
        <h3 className="font-title text-lg sm:text-xl font-bold text-ink">
          <a
            href={openSource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            {openSource.name} <span aria-hidden="true" className="text-sm">↗</span>
            <span className="sr-only"> (GitHub, opens in a new tab)</span>
          </a>
        </h3>
        <p className="text-[14px] text-neutral-700 leading-relaxed mt-1.5">{openSource.description}</p>
      </article>

      <p className="mt-5 text-[14px] text-neutral-800">
        Open to conversations about AI product, health-tech and data strategy.{' '}
        <a
          href={PERSONAL_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent hover:text-accent-strong transition-colors"
        >
          Message me on LinkedIn
        </a>
      </p>
    </section>
  );
};
