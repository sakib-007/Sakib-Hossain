import React from 'react';

interface FeaturedBadgeProps {
  onClick?: () => void;
}

export const FeaturedBadge: React.FC<FeaturedBadgeProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-label="Watch the featured project: QueryCourier demo"
      className="group relative inline-flex items-center justify-center w-24 h-24 rounded-full cursor-pointer transition-transform duration-300 hover:scale-105"
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out group-hover:rotate-45"
      >
        <defs>
          <path id="featuredWorkArc" d="M 16,50 A 34,34 0 0,1 84,50" fill="none" />
        </defs>
        <text className="text-[8.5px] uppercase tracking-[0.22em] font-bold fill-accent">
          <textPath href="#featuredWorkArc" startOffset="50%" textAnchor="middle">
            FEATURED WORK
          </textPath>
        </text>
      </svg>
      <span
        aria-hidden="true"
        className="relative flex flex-col items-center pt-3 text-accent text-[13px] leading-none"
      >
        <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
        <span className="-mt-1 transition-transform duration-300 group-hover:translate-y-1">↓</span>
      </span>
    </button>
  );
};
