import React from 'react';
import { JOURNEY_CHAPTERS, PERSONAL_INFO } from '../data/cvData';

/** Renders "**phrase**" as an editorial highlight. */
const renderRich = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="prose-mark">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );

export const JourneySection: React.FC = () => {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="section-enter w-full h-full flex flex-col justify-center py-1 sm:py-2 lg:py-0 max-w-2xl xl:max-w-3xl"
    >
      <h2 id="journey-title" className="sr-only">
        Journey: from computer science student to AI product lead
      </h2>

      <ol className="flex flex-col gap-y-2.5 sm:gap-y-2 lg:gap-y-1.5 xl:gap-y-2">
        {JOURNEY_CHAPTERS.map((chapter) => (
          <li key={chapter.id} className="grid grid-cols-[3rem_1fr] sm:grid-cols-[3.5rem_1fr] gap-x-3">
            <span className="pt-[3px] font-mono text-[11.5px] sm:text-[12px] font-medium tracking-wider text-neutral-500 tabular-nums">
              {chapter.year}
            </span>
            <div className="border-l border-neutral-200 pl-3 sm:pl-3.5">
              <h3 className="font-title text-[16px] sm:text-[16.5px] xl:text-[17.5px] font-bold text-ink tracking-[-0.015em] leading-[1.25]">
                {chapter.heading}
              </h3>
              <p className="mt-0.5 text-[14px] xl:text-[14.5px] text-neutral-700 leading-[1.5] lg:leading-[1.42]">
                {renderRich(chapter.content)}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-4 lg:mt-3 grid grid-cols-[3rem_1fr] sm:grid-cols-[3.5rem_1fr] gap-x-3 text-[14px] text-neutral-800">
        <span aria-hidden="true" className="pt-[3px] text-accent-mark font-bold">→</span>
        <span>
          Building AI for health, data products, or analytics at scale?{' '}
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent hover:text-accent-strong transition-colors"
          >
            Let’s talk on LinkedIn
          </a>
        </span>
      </p>
    </section>
  );
};
