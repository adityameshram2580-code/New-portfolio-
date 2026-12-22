import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/portfolioData';
import { wrapIndex } from '../utils/portfolioLogic';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onInquire: (inquiryType: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onSelectProject,
  onInquire,
}) => {
  const [assetIndex, setAssetIndex] = useState(0);

  useEffect(() => {
    setAssetIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setAssetIndex((idx) => wrapIndex(idx, 1, project.assets.length));
      } else if (e.key === 'ArrowLeft') {
        setAssetIndex((idx) => wrapIndex(idx, -1, project.assets.length));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeAsset = project.assets[assetIndex] || project.assets[0];
  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) =>
    project.relatedIds.includes(p.id)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      className="fixed inset-0 z-[95] flex flex-col bg-[#080808]/98 backdrop-blur-xl overflow-y-auto"
    >
      {/* Top sticky control bar */}
      <div className="sticky top-0 z-20 bg-[#080808]/92 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#B5B5B5] truncate">
              <span className="text-[#FF3B1D] font-semibold tabular-nums">
                {project.number}
              </span>
              <span className="mx-2 text-white/30" aria-hidden="true">
                ·
              </span>
              <span>{project.categoryLabel}</span>
              <span className="mx-2 text-white/30" aria-hidden="true">
                ·
              </span>
              <span>{project.typeNote}</span>
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white truncate">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="inline-flex items-center justify-center w-11 h-11 border border-white/15 bg-[#151515] text-white hover:border-[#FF3B1D] hover:text-[#FF3B1D] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
        {/* Interactive Large Asset Stage */}
        {activeAsset && (
          <div className="mb-10">
            <div className="relative bg-[#151515] border border-white/10 flex items-center justify-center min-h-[320px] sm:min-h-[500px] max-h-[70vh] overflow-hidden">
              <SafeImage
                src={activeAsset.src}
                alt={activeAsset.alt}
                fallbackTitle={activeAsset.title}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              {project.assets.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setAssetIndex((idx) => wrapIndex(idx, -1, project.assets.length))
                    }
                    aria-label="Previous project visual"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#080808]/80 border border-white/20 text-white hover:border-[#FF3B1D] hover:bg-[#FF3B1D] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setAssetIndex((idx) => wrapIndex(idx, 1, project.assets.length))
                    }
                    aria-label="Next project visual"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#080808]/80 border border-white/20 text-white hover:border-[#FF3B1D] hover:bg-[#FF3B1D] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-white">{activeAsset.title}</h3>
                <p className="text-sm text-[#B5B5B5]">{activeAsset.caption}</p>
              </div>
              <p className="text-xs text-[#B5B5B5] tabular-nums shrink-0">
                Frame {assetIndex + 1} / {project.assets.length}
              </p>
            </div>

            {/* Thumbnail Strip */}
            {project.assets.length > 1 && (
              <div className="mt-5 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {project.assets.map((asset, idx) => (
                  <button
                    key={asset.src + idx}
                    type="button"
                    onClick={() => setAssetIndex(idx)}
                    aria-label={`View frame ${idx + 1}: ${asset.title}`}
                    className={`relative w-24 h-16 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                      idx === assetIndex
                        ? 'border-[#FF3B1D] opacity-100'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={asset.src}
                      alt={asset.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Case Study Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-8 border-t border-white/10">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="font-display font-bold text-2xl text-white uppercase tracking-wide mb-2">
                Overview
              </h3>
              <p className="text-sm sm:text-base text-[#B5B5B5] leading-relaxed">
                {project.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <h4 className="font-display font-bold text-lg text-white uppercase tracking-wide mb-2">
                  Objective
                </h4>
                <p className="text-sm text-[#B5B5B5] leading-relaxed">
                  {project.objective}
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-white uppercase tracking-wide mb-2">
                  Creative Approach
                </h4>
                <p className="text-sm text-[#B5B5B5] leading-relaxed">
                  {project.approach}
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-lg text-white uppercase tracking-wide mb-3">
                Key Highlights
              </h4>
              <ul className="space-y-2 text-sm text-[#B5B5B5]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-[#FF3B1D] font-bold mt-0.5" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[#151515] border border-white/10 space-y-5">
              <div>
                <h4 className="text-xs tracking-[0.2em] text-[#B5B5B5] uppercase mb-2">
                  Tools Used
                </h4>
                <p className="text-sm font-medium text-white">
                  {project.tools.join(' · ')}
                </p>
              </div>

              {project.palette && project.palette.length > 0 && (
                <div>
                  <h4 className="text-xs tracking-[0.2em] text-[#B5B5B5] uppercase mb-3">
                    Color System
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {project.palette.map((swatch) => (
                      <div key={swatch.hex} className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 shrink-0 border border-white/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-white truncate">
                            {swatch.name}
                          </p>
                          <p className="text-[11px] text-[#B5B5B5] font-mono tabular-nums">
                            {swatch.hex}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.typography && project.typography.length > 0 && (
                <div>
                  <h4 className="text-xs tracking-[0.2em] text-[#B5B5B5] uppercase mb-2">
                    Typography
                  </h4>
                  <p className="text-sm text-white">{project.typography.join(', ')}</p>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquire(project.inquiryType);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors cursor-pointer"
              >
                Discuss a Similar Project
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="pt-8 border-t border-white/10">
            <h3 className="font-display font-bold text-2xl text-white uppercase mb-5">
              Related Work
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProjects.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProject(rel)}
                  className="group flex items-center gap-4 p-4 bg-[#151515] border border-white/10 hover:border-[#FF3B1D]/60 text-left transition-colors cursor-pointer"
                >
                  <div className="w-24 h-20 shrink-0 overflow-hidden bg-[#080808]">
                    <SafeImage
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#FF3B1D] font-semibold">
                      {rel.number} · {rel.categoryLabel}
                    </p>
                    <p className="font-display font-bold text-xl text-white truncate group-hover:text-[#FF542E] transition-colors">
                      {rel.title}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#B5B5B5] group-hover:text-[#FF3B1D] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
