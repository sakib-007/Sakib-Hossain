import React from 'react';
import { FeaturedBadge } from './FeaturedBadge';
import portraitJpg from '../assets/images/sakib-hossain-portrait.jpg';
import portraitWebp from '../assets/images/sakib-hossain-portrait.webp';

export const PORTRAIT_SRC = { jpg: portraitJpg, webp: portraitWebp, width: 840, height: 1024 };
export const PORTRAIT_ALT =
  'Black-and-white portrait of Sakib Hossain, AI product lead and data analytics manager in Dhaka';

interface PortraitViewProps {
  onOpenLightbox?: () => void;
  onOpenWork?: () => void;
}

export const PortraitView: React.FC<PortraitViewProps> = ({ onOpenLightbox, onOpenWork }) => {
  return (
    <figure className="relative m-0 w-full h-full flex items-end justify-end">
      <div className="relative">
        <div className="absolute -top-9 -left-6 sm:-top-11 sm:-left-11 z-30">
          <FeaturedBadge onClick={onOpenWork} />
        </div>

        <button
          type="button"
          onClick={onOpenLightbox}
          aria-haspopup="dialog"
          aria-label="Enlarge portrait"
          className="block cursor-zoom-in"
        >
          <picture>
            <source srcSet={PORTRAIT_SRC.webp} type="image/webp" />
            <img
              src={PORTRAIT_SRC.jpg}
              alt={PORTRAIT_ALT}
              width={PORTRAIT_SRC.width}
              height={PORTRAIT_SRC.height}
              fetchPriority="high"
              decoding="async"
              className="block w-auto h-auto max-h-[46vh] sm:max-h-[52vh] max-w-[78vw] sm:max-w-[420px] object-cover object-top bg-neutral-100 transition-[filter] duration-500 hover:contrast-110"
            />
          </picture>
        </button>
      </div>
    </figure>
  );
};
