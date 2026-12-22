import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PHOTOGRAPHY_FRAMES } from '../data/portfolioData';
import { wrapIndex } from '../utils/portfolioLogic';
import { SafeImage } from './SafeImage';

export const PhotographySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((i) =>
          i === null ? 0 : wrapIndex(i, 1, PHOTOGRAPHY_FRAMES.length)
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((i) =>
          i === null ? 0 : wrapIndex(i, -1, PHOTOGRAPHY_FRAMES.length)
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const activeFrame =
    selectedIndex !== null ? PHOTOGRAPHY_FRAMES[selectedIndex] : null;

  return (
    <section
      aria-label="Photography Showcase"
      className="py-20 sm:py-28 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs sm:text-sm tracking-[0.26em] text-[#FF3B1D] font-semibold mb-2">
              Editorial Gallery
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[0.95] text-white uppercase">
              Photography Frames
            </h2>
          </div>
          <p className="text-sm text-[#B5B5B5] max-w-md">
            Fashion portraits, fragrance lighting, commercial beverages, and food styling. Select
            any frame to inspect full screen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {PHOTOGRAPHY_FRAMES.map((frame, idx) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${frame.title} in full screen`}
              className={`group relative overflow-hidden bg-[#151515] border border-white/10 hover:border-[#FF3B1D]/70 text-left cursor-pointer ${
                idx === 0 ? 'md:col-span-2 md:aspect-[16/9] aspect-[4/3]' : 'aspect-[4/5]'
              }`}
            >
              <SafeImage
                src={frame.src}
                alt={frame.alt}
                fallbackTitle={frame.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs text-[#FF3B1D] font-semibold">{frame.category}</p>
                <p className="font-display font-bold text-2xl text-white mt-0.5 leading-tight">
                  {frame.title}
                </p>
                <p className="text-xs text-[#B5B5B5] mt-1">{frame.note}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeFrame && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          className="fixed inset-0 z-[96] bg-[#080808]/97 backdrop-blur-xl flex flex-col justify-between p-5 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-[#B5B5B5] tabular-nums">
              {activeFrame.category} · Frame {selectedIndex + 1} / {PHOTOGRAPHY_FRAMES.length}
            </p>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photograph viewer"
              className="inline-flex items-center justify-center w-11 h-11 bg-[#151515] border border-white/15 text-white hover:border-[#FF3B1D] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <SafeImage
              src={activeFrame.src}
              alt={activeFrame.alt}
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
            <button
              type="button"
              onClick={() =>
                setSelectedIndex(wrapIndex(selectedIndex, -1, PHOTOGRAPHY_FRAMES.length))
              }
              aria-label="Previous photograph"
              className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#151515]/85 border border-white/20 text-white hover:border-[#FF3B1D] cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setSelectedIndex(wrapIndex(selectedIndex, 1, PHOTOGRAPHY_FRAMES.length))
              }
              aria-label="Next photograph"
              className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#151515]/85 border border-white/20 text-white hover:border-[#FF3B1D] cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center">
            <h3 className="font-display font-bold text-2xl text-white">
              {activeFrame.title}
            </h3>
            <p className="text-sm text-[#B5B5B5] mt-1">{activeFrame.note}</p>
          </div>
        </div>
      )}
    </section>
  );
};
