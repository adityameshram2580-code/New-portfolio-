import React from 'react';
import { CREATIVE_PRINCIPLES, OWNER_PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[#0C0C0C] border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-12">
          <p className="text-xs sm:text-sm tracking-[0.26em] text-[#FF3B1D] font-semibold mb-2">
            About Me
          </p>
          <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.92] text-white uppercase text-balance">
            Creative Mind. Visual Storyteller.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[420px] bg-[#151515] border border-white/10 overflow-hidden group">
              <SafeImage
                src={OWNER_PROFILE.portraits.about}
                alt={OWNER_PROFILE.portraits.aboutAlt}
                fallbackTitle={OWNER_PROFILE.fullName}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808]/95 via-[#080808]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-signature text-3xl text-white leading-none">
                    {OWNER_PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs text-[#B5B5B5]">{OWNER_PROFILE.location}</p>
                </div>
                <p className="text-xs text-[#FF3B1D] font-semibold whitespace-nowrap">
                  {OWNER_PROFILE.instagramHandle}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Bio + Creative Principles */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-4 text-sm sm:text-base text-[#B5B5B5] leading-relaxed max-w-[65ch]">
              {OWNER_PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-white text-lg sm:text-xl font-medium leading-snug' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-white/10">
              {CREATIVE_PRINCIPLES.map((item, idx) => (
                <div key={item.title} className="group">
                  <div className="flex items-baseline gap-2.5 mb-1.5">
                    <span className="text-xs font-semibold text-[#FF3B1D] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display font-bold text-xl text-white tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#B5B5B5] leading-relaxed pl-6">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
