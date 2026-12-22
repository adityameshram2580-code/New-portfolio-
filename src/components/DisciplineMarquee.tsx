import React from 'react';
import { CORE_DISCIPLINES } from '../data/portfolioData';

export const DisciplineMarquee: React.FC = () => {
  const repeated = [...CORE_DISCIPLINES, ...CORE_DISCIPLINES];

  return (
    <div
      aria-label="Creative disciplines"
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#0D0D0D] py-4 select-none"
    >
      <div className="flex w-max animate-marquee will-change-transform">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="font-display font-bold text-lg sm:text-xl tracking-wider uppercase text-white/85 whitespace-nowrap px-5 sm:px-7">
              {item}
            </span>
            <span className="text-[#FF3B1D] text-lg font-bold" aria-hidden="true">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
