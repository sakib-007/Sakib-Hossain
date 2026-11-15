import React from 'react';
import { SELECTED_WORKS_DATA } from '../data/cvData';

interface SelectedWorksSectionProps {
  onTriggerPhotoUpload?: () => void;
}

export const SelectedWorksSection: React.FC<SelectedWorksSectionProps> = ({ onTriggerPhotoUpload }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center py-1 sm:py-2 lg:py-0 max-w-2xl xl:max-w-3xl">
      {/* Section Header */}
      <div className="mb-2.5 sm:mb-3">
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
            Selected Works
          </span>
          <span className="text-neutral-300 text-xs font-bold">·</span>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-sans font-semibold text-neutral-500">
            Open Source
          </span>
        </div>
        <h2 className="font-title text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-neutral-950 tracking-tight leading-tight mt-0.5">
          Publications, Neural Models &amp; Open Source
        </h2>
      </div>

      {/* Publications & Open Source List */}
      <div className="flex flex-col gap-y-2 sm:gap-y-2.5">
        {SELECTED_WORKS_DATA.map((item) => (
          <div
            key={item.id}
            className="p-3 sm:p-3.5 border border-neutral-200/90 hover:border-neutral-900 transition-colors bg-neutral-50/50 group rounded-xs"
          >
            {/* Meta Tag: Platform and Year */}
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-semibold text-neutral-500">
                <span className="text-orange-600 font-bold">{item.platform}</span>
                <span className="text-neutral-300">·</span>
                <span>{item.yearOrType}</span>
              </div>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-neutral-900 hover:text-orange-600 transition-colors flex items-center gap-0.5"
                title={`Open ${item.title}`}
              >
                <span>Read</span>
                <span className="text-[10px]">↗</span>
              </a>
            </div>

            {/* Title */}
            <h3 className="font-title text-[14.5px] sm:text-[15px] lg:text-[15.5px] font-bold text-neutral-950 group-hover:text-orange-600 transition-colors leading-snug">
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-3"
              >
                {item.title}
              </a>
            </h3>

            {/* Description */}
            <p className="text-[11.5px] sm:text-[12px] text-neutral-600 leading-[1.45] mt-0.5">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Mobile/Direct Photo Upload Action */}
      {onTriggerPhotoUpload && (
        <div className="mt-3 pt-2.5 border-t border-neutral-100 flex items-center justify-between sm:hidden">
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
