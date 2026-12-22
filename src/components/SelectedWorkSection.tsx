import React, { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
} from '../data/portfolioData';
import { filterProjectsByCategory } from '../utils/portfolioLogic';
import { SafeImage } from './SafeImage';

interface SelectedWorkSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const trackRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(PORTFOLIO_PROJECTS, activeCategory),
    [activeCategory]
  );

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.min(el.clientWidth * 0.72, 580),
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="work"
      className="relative py-20 sm:py-28 bg-[#080808] overflow-hidden"
    >
      {/* Reference-inspired warm amber-crimson horizon aura behind floating perspective cards */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 55%, rgba(255,59,29,0.12) 0%, rgba(245,158,11,0.06) 38%, rgba(8,8,8,0) 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs sm:text-sm tracking-[0.26em] text-[#FF3B1D] font-semibold mb-2">
              Featured Portfolio
            </p>
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.92] text-white uppercase">
              Selected Work
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B5B5B5] max-w-xl">
              A collection of creative projects, visual campaigns and design explorations across
              branding, social media, advertising, photography, and storytelling.
            </p>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-6">
            <p className="text-xs sm:text-sm text-[#B5B5B5] tabular-nums whitespace-nowrap">
              Showing <span className="text-white font-semibold">{filteredProjects.length}</span> of{' '}
              {PORTFOLIO_PROJECTS.length} projects
            </p>

            {/* Desktop gallery navigation arrows */}
            <div className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll projects left"
                className="inline-flex items-center justify-center w-11 h-11 border border-white/15 bg-[#151515] text-white hover:border-[#FF3B1D] hover:text-[#FF3B1D] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll projects right"
                className="inline-flex items-center justify-center w-11 h-11 border border-white/15 bg-[#151515] text-white hover:border-[#FF3B1D] hover:text-[#FF3B1D] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-10 border-b border-white/10"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  if (trackRef.current) {
                    trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                  }
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 -mb-[13px] ${
                  isSelected
                    ? 'text-white border-[#FF3B1D]'
                    : 'text-[#B5B5B5] border-transparent hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Empty filter safeguard */}
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center border border-white/10 bg-[#151515]/50">
            <p className="text-lg text-white font-display font-bold">
              No projects match this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 px-5 py-2.5 text-xs font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <>
            {/* Desktop: Cinematic Horizontal Perspective Showcase */}
            <div
              ref={trackRef}
              className="hidden lg:flex gap-7 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-6 pt-2"
              style={{ perspective: '1400px' }}
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  variant="horizontal"
                  onSelect={() => onSelectProject(project)}
                />
              ))}
            </div>

            {/* Mobile & Tablet: Smooth Vertical Project Stack */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  variant="grid"
                  onSelect={() => onSelectProject(project)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  variant: 'horizontal' | 'grid';
  onSelect: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  variant,
  onSelect,
}) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (variant !== 'horizontal') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${px * 6}deg) rotateX(${-py * 5}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateY(0deg) rotateX(0deg) translateY(0px)';
    }
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={`Open case study for ${project.title}`}
      className={`group relative flex flex-col text-left bg-[#151515] border border-white/10 hover:border-[#FF3B1D]/70 overflow-hidden transition-[border-color,transform,box-shadow] duration-300 ease-out cursor-pointer snap-start hover:shadow-[0_24px_60px_rgba(255,59,29,0.16)] ${
        variant === 'horizontal' ? 'w-[490px] xl:w-[540px] shrink-0' : 'w-full'
      }`}
    >
      {/* Visual Frame */}
      <div className="relative w-full aspect-[16/11] overflow-hidden bg-[#0D0D0D]">
        <SafeImage
          src={project.coverImage}
          alt={project.coverAlt}
          fallbackTitle={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/15 to-[#080808]/65"
        />
        {/* Large animated project number */}
        <span
          aria-hidden="true"
          className="absolute top-4 left-5 font-display font-extrabold text-5xl leading-none text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] tabular-nums transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#FF3B1D]"
        >
          {project.number}
        </span>
      </div>

      {/* Unboxed Metadata & Content */}
      <div className="flex flex-col flex-1 justify-between p-6 sm:p-7">
        <div>
          <p className="text-xs text-[#B5B5B5] tracking-wide mb-2">
            <span className="text-[#FF3B1D] font-semibold">{project.categoryLabel}</span>
            <span className="mx-2 text-white/30" aria-hidden="true">
              ·
            </span>
            <span>{project.typeNote}</span>
          </p>

          <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-white group-hover:text-[#FF542E] transition-colors text-balance">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm text-[#B5B5B5] leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <p className="text-xs text-[#B5B5B5] truncate">
            {project.tools.join(' · ')}
          </p>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white group-hover:text-[#FF3B1D] transition-colors whitespace-nowrap shrink-0">
            View Project
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </button>
  );
};
