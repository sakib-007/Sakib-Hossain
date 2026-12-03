import React from 'react';
import { PERSONAL_INFO, SELECTED_WORKS_DATA } from '../data/cvData';

export const SelectedWorksSection: React.FC = () => {
  return (
    <section
      id="works"
      aria-labelledby="works-title"
      className="section-enter w-full h-full flex flex-col justify-center py-1 sm:py-2 lg:py-0 max-w-2xl xl:max-w-3xl"
    >
      <p className="text-[12px] uppercase tracking-[0.22em] font-bold text-accent">Writing &amp; work</p>
      <h2
        id="works-title"
        className="font-title text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-ink tracking-tight leading-tight mt-1 mb-3"
      >
        Essays on machine learning, and tools I’ve open-sourced
      </h2>

      <ul className="flex flex-col gap-y-2.5">
        {SELECTED_WORKS_DATA.map((item) => (
          <li key={item.id}>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-3 sm:p-3.5 border border-neutral-200 hover:border-ink transition-colors bg-neutral-50/50"
            >
              <span className="flex items-center justify-between gap-2 mb-1 text-[11.5px] uppercase tracking-[0.14em] font-semibold text-neutral-600">
                <span>
                  <span className="text-accent font-bold">{item.platform}</span>
                  <span className="text-neutral-300 mx-1.5" aria-hidden="true">·</span>
                  {item.yearOrType}
                </span>
                <span className="text-ink normal-case tracking-normal text-[12px] font-bold group-hover:text-accent transition-colors" aria-hidden="true">
                  Read ↗
                </span>
              </span>
              <span className="block font-title text-[15.5px] font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                {item.title}
              </span>
              <span className="block text-[13px] text-neutral-700 leading-[1.5] mt-0.5">
                {item.description}
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[13px] text-neutral-600">
        More on{' '}
        <a href={PERSONAL_INFO.medium} target="_blank" rel="noopener noreferrer me" className="editorial-link font-semibold text-neutral-900">
          Medium
        </a>{' '}
        and{' '}
        <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer me" className="editorial-link font-semibold text-neutral-900">
          GitHub
        </a>
        .
      </p>
    </section>
  );
};
