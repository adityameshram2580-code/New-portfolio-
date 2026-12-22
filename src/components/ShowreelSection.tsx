import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Instagram,
  Pause,
  Play,
  Upload,
} from 'lucide-react';
import {
  OWNER_PROFILE,
  REEL_CATEGORIES,
  REEL_SLOTS,
  SHOWREEL_CONFIG,
} from '../data/portfolioData';
import { filterReelsByCategory, wrapIndex } from '../utils/portfolioLogic';
import { SafeImage } from './SafeImage';

export const ShowreelSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [uploadedShowreelUrl, setUploadedShowreelUrl] = useState<string | null>(null);
  const [activeReelCategory, setActiveReelCategory] = useState('All');
  const [reelUploads, setReelUploads] = useState<Record<string, string>>({});

  const mainVideoRef = useRef<HTMLVideoElement | null>(null);
  const mainFileInputRef = useRef<HTMLInputElement | null>(null);

  const activeShowreelVideo = uploadedShowreelUrl || SHOWREEL_CONFIG.videoUrl;
  const activeSlide = SHOWREEL_CONFIG.slides[slideIndex];

  const filteredReels = useMemo(
    () => filterReelsByCategory(REEL_SLOTS, activeReelCategory),
    [activeReelCategory]
  );

  // Automatic storyboard preview playback when no MP4 is uploaded yet
  useEffect(() => {
    if (!isPlaying || activeShowreelVideo) return;
    const timer = window.setInterval(() => {
      setSlideIndex((idx) => wrapIndex(idx, 1, SHOWREEL_CONFIG.slides.length));
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeShowreelVideo]);

  const handleToggleMainPlay = () => {
    if (activeShowreelVideo && mainVideoRef.current) {
      if (mainVideoRef.current.paused) {
        void mainVideoRef.current.play();
        setIsPlaying(true);
      } else {
        mainVideoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleMainFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (uploadedShowreelUrl) {
      URL.revokeObjectURL(uploadedShowreelUrl);
    }
    const url = URL.createObjectURL(file);
    setUploadedShowreelUrl(url);
    setIsPlaying(false);
  };

  const handleReelFileUpload = (
    reelId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReelUploads((prev) => {
      if (prev[reelId]) {
        URL.revokeObjectURL(prev[reelId]);
      }
      return { ...prev, [reelId]: URL.createObjectURL(file) };
    });
  };

  return (
    <section id="showreel" className="py-20 sm:py-28 bg-[#0C0C0C] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs sm:text-sm tracking-[0.26em] text-[#FF3B1D] font-semibold mb-2">
              Motion &amp; Visual Direction
            </p>
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.92] text-white uppercase">
              Watch My Showreel
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={mainFileInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={handleMainFileUpload}
              className="hidden"
              aria-label="Upload showreel video file"
            />
            <button
              type="button"
              onClick={() => mainFileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white border border-white/20 hover:border-[#FF3B1D] bg-[#151515] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5 text-[#FF3B1D]" />
              Preview Local MP4
            </button>
            <a
              href={OWNER_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5" />
              {OWNER_PROFILE.instagramHandle}
            </a>
          </div>
        </div>

        {/* Widescreen 16:9 Cinema Frame */}
        <div className="relative w-full aspect-video bg-[#080808] border border-white/15 overflow-hidden group">
          {activeShowreelVideo ? (
            <video
              ref={mainVideoRef}
              src={activeShowreelVideo}
              controls
              playsInline
              poster={SHOWREEL_CONFIG.posterImage}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <SafeImage
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.title}
                fallbackTitle={activeSlide.title}
                className={`w-full h-full object-cover transition-opacity duration-700 ${
                  isPlaying ? 'animate-ken-burns' : 'scale-100'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-[#080808]/35"
              />

              {/* Circular Play / Pause Trigger */}
              <button
                type="button"
                onClick={handleToggleMainPlay}
                aria-label={isPlaying ? 'Pause showreel preview' : 'Play showreel preview'}
                className="absolute inset-0 flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-white/40 bg-[#080808]/75 backdrop-blur-md text-white transition-all duration-300 group-hover:scale-105 group-hover:border-[#FF3B1D] group-hover:bg-[#FF3B1D]/90 ${
                    isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8 ml-1" />
                  )}
                </span>
              </button>

              {/* Showreel Frame Metadata & Controls */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#FF3B1D] font-semibold tracking-wider mb-1">
                    Visual Reel Preview · Drop showreel.mp4 in /public/videos/ to replace
                  </p>
                  <h3 className="font-display font-bold text-2xl sm:text-4xl text-white leading-none">
                    {activeSlide.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#B5B5B5]">
                    {activeSlide.subtitle}
                    <span className="mx-2 text-white/30" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums">{activeSlide.duration}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((idx) =>
                        wrapIndex(idx, -1, SHOWREEL_CONFIG.slides.length)
                      )
                    }
                    aria-label="Previous showreel frame"
                    className="inline-flex items-center justify-center w-10 h-10 bg-[#080808]/80 border border-white/20 text-white hover:border-[#FF3B1D] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((idx) =>
                        wrapIndex(idx, 1, SHOWREEL_CONFIG.slides.length)
                      )
                    }
                    aria-label="Next showreel frame"
                    className="inline-flex items-center justify-center w-10 h-10 bg-[#080808]/80 border border-white/20 text-white hover:border-[#FF3B1D] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Minimal timeline progress bar */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15 flex">
                {SHOWREEL_CONFIG.slides.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`Jump to ${s.title}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`flex-1 h-full transition-colors cursor-pointer ${
                      idx <= slideIndex ? 'bg-[#FF3B1D]' : 'bg-transparent hover:bg-white/25'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Connected @ar_production203 Vertical Reel Showcase */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase">
                Reels &amp; Vertical Stories
              </h3>
              <p className="mt-1 text-sm text-[#B5B5B5]">
                Editable 9:16 preview slots connected to{' '}
                <a
                  href={OWNER_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#FF3B1D] underline underline-offset-4 transition-colors"
                >
                  {OWNER_PROFILE.instagramHandle}
                </a>
                . Upload local MP4 clips to preview directly inside each frame.
              </p>
            </div>
            <a
              href={OWNER_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF3B1D] transition-colors whitespace-nowrap"
            >
              Explore More Reels
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Filter video reels by category"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-7 border-b border-white/10"
          >
            {REEL_CATEGORIES.map((cat) => {
              const selected = activeReelCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveReelCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 -mb-[13px] ${
                    selected
                      ? 'text-white border-[#FF3B1D]'
                      : 'text-[#B5B5B5] border-transparent hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filteredReels.length === 0 ? (
            <div className="py-12 text-center border border-white/10 bg-[#151515]/50">
              <p className="text-sm text-[#B5B5B5]">
                No reel slots in this category yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveReelCategory('All')}
                className="mt-3 text-xs font-semibold text-[#FF3B1D] hover:underline cursor-pointer"
              >
                Show all reel slots
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredReels.map((reel) => {
                const videoSrc = reelUploads[reel.id] || reel.videoUrl;
                const inputId = `reel-upload-${reel.id}`;
                return (
                  <article
                    key={reel.id}
                    className="flex flex-col bg-[#151515] border border-white/10 overflow-hidden"
                  >
                    <div className="relative aspect-[9/14] bg-[#080808] overflow-hidden">
                      {videoSrc ? (
                        <video
                          src={videoSrc}
                          controls
                          playsInline
                          poster={reel.posterImage}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <SafeImage
                            src={reel.posterImage}
                            alt={`${reel.title} — editable reel preview frame`}
                            fallbackTitle={reel.title}
                            className="w-full h-full object-cover opacity-80"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#080808]/40"
                          />
                          <label
                            htmlFor={inputId}
                            className="absolute inset-0 flex flex-col items-center justify-center gap-2 cursor-pointer group"
                          >
                            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#080808]/75 border border-white/30 text-white group-hover:border-[#FF3B1D] group-hover:bg-[#FF3B1D] transition-colors">
                              <Upload className="w-5 h-5" />
                            </span>
                            <span className="text-xs font-semibold text-white tracking-wide">
                              Upload Reel Preview
                            </span>
                          </label>
                          <input
                            id={inputId}
                            type="file"
                            accept="video/mp4,video/webm,video/quicktime"
                            onChange={(e) => handleReelFileUpload(reel.id, e)}
                            className="hidden"
                          />
                        </>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#FF3B1D] font-semibold">
                          {reel.category}
                        </p>
                        <h4 className="font-display font-bold text-xl text-white mt-1">
                          {reel.title}
                        </h4>
                        <p className="mt-1.5 text-xs text-[#B5B5B5] leading-relaxed">
                          {reel.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                        <a
                          href={reel.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-white hover:text-[#FF3B1D] transition-colors inline-flex items-center gap-1"
                        >
                          Instagram
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <label
                          htmlFor={inputId}
                          className="text-xs text-[#B5B5B5] hover:text-white cursor-pointer transition-colors"
                        >
                          {videoSrc ? 'Replace file' : 'Add file'}
                        </label>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
