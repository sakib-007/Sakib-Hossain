import React from 'react';

interface FeaturedBadgeProps {
  onClick?: () => void;
}

export const FeaturedBadge: React.FC<FeaturedBadgeProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative inline-flex flex-col items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105 focus:outline-none"
      title="View Featured Work & Projects"
      aria-label="View Featured Work"
    >
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Curved circular SVG text */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full transform transition-transform duration-700 ease-out group-hover:rotate-45"
        >
          <defs>
            {/* Top semi-circle arc for text reading upright */}
            <path
              id="featuredWorkArc"
              d="M 16,50 A 34,34 0 0,1 84,50"
              fill="none"
            />
          </defs>
          <text
            className="text-[8.5px] uppercase tracking-[0.22em] font-sans font-bold fill-orange-600 group-hover:fill-orange-500 transition-colors"
          >
            <textPath
              href="#featuredWorkArc"
              startOffset="50%"
              textAnchor="middle"
            >
              FEATURED WORK
            </textPath>
          </text>
        </svg>

        {/* Downward arrows in center matching reference image */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-3 pointer-events-none text-orange-600 group-hover:text-orange-500 transition-colors">
          <span className="text-[12px] leading-none transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
          <span className="text-[12px] leading-none -mt-1 transition-transform duration-300 group-hover:translate-y-1">↓</span>
        </div>
      </div>
    </button>
  );
};
