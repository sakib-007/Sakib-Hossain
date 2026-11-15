import React from 'react';
import { ABOUT_ME_DATA } from '../data/cvData';

interface AboutMeSectionProps {
  onTriggerPhotoUpload?: () => void;
}

export const AboutMeSection: React.FC<AboutMeSectionProps> = ({ onTriggerPhotoUpload }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center py-2 sm:py-3 lg:py-1 max-w-2xl xl:max-w-3xl">
      {/* Section Kicker */}
      <div className="mb-2 sm:mb-3">
        <div className="flex items-center gap-2">
          {onTriggerPhotoUpload && (
            <>
              <button
                type="button"
                onClick={onTriggerPhotoUpload}
                className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-sans font-bold text-neutral-500 hover:text-orange-600 transition-colors flex items-center gap-1 cursor-pointer"
                title="Upload custom portrait photo"
              >
                <span>Upload photo</span>
                <span className="text-[10px]">↑</span>
              </button>
              <span className="text-neutral-300">·</span>
            </>
          )}
          <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] font-sans font-bold text-orange-600">
            {ABOUT_ME_DATA.sectionTitle}
          </span>
        </div>
        <h2 className="font-title text-2xl sm:text-3xl lg:text-[2rem] font-bold text-neutral-950 tracking-tight leading-tight mt-1 capitalize">
          {ABOUT_ME_DATA.subtitle}
        </h2>
      </div>

      {/* Main Career & Education Prose */}
      <div className="space-y-3 sm:space-y-3.5 mb-5 sm:mb-6">
        <p className="text-[13.5px] sm:text-[14px] lg:text-[14.5px] text-neutral-800 leading-[1.55] font-normal">
          {ABOUT_ME_DATA.careerParagraph}
        </p>
        <p className="text-[13.5px] sm:text-[14px] lg:text-[14.5px] text-neutral-800 leading-[1.55] font-normal">
          {ABOUT_ME_DATA.educationParagraph}
        </p>
      </div>

      {/* Open Source Project Card */}
      <div className="p-4 sm:p-5 border border-neutral-200/90 hover:border-neutral-900 transition-colors bg-neutral-50/60 rounded-xs">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-orange-600">
            {ABOUT_ME_DATA.openSource.sectionTitle}
          </span>
          <a
            href={ABOUT_ME_DATA.openSource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-neutral-900 hover:text-orange-600 transition-colors flex items-center gap-1"
            title="View QueryCourier on GitHub"
          >
            <span>GitHub Repository</span>
            <span>↗</span>
          </a>
        </div>
        <h3 className="font-title text-lg sm:text-xl font-bold text-neutral-950">
          <a
            href={ABOUT_ME_DATA.openSource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-600 transition-colors underline underline-offset-4 decoration-neutral-300 hover:decoration-orange-600"
          >
            {ABOUT_ME_DATA.openSource.name}
          </a>
        </h3>
        <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed mt-1.5">
          {ABOUT_ME_DATA.openSource.description}
        </p>
      </div>

      {/* Mobile/Direct Photo Upload Action */}
      {onTriggerPhotoUpload && (
        <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between sm:hidden">
          <span className="text-xs text-neutral-500">Update Profile Visual</span>
          <button
            type="button"
            onClick={onTriggerPhotoUpload}
            className="text-xs font-bold text-neutral-900 hover:text-orange-600 underline underline-offset-2 flex items-center gap-1 cursor-pointer"
          >
            <span>Upload Photo</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      )}
    </div>
  );
};
