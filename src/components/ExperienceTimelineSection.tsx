import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  JOURNEY_MILESTONES,
  OWNER_PROFILE,
  PORTFOLIO_PROJECTS,
  PROCESS_STEPS,
  ROLES_OF_INTEREST,
  type PortfolioProject,
} from '../data/portfolioData';
import { wrapIndex } from '../utils/portfolioLogic';
import { SafeImage } from './SafeImage';

interface ExperienceTimelineSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  onInquireRole: (inquiryType: string) => void;
}

export const ExperienceTimelineSection: React.FC<ExperienceTimelineSectionProps> = ({
  onSelectProject,
  onInquireRole,
}) => {
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(
    JOURNEY_MILESTONES.length - 1
  );
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const activeMilestone = JOURNEY_MILESTONES[activeMilestoneIdx];
  const activeStep = PROCESS_STEPS[activeStepIdx];

  const handleOpenRelated = (projectId?: string) => {
    if (!projectId) return;
    const found = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
    if (found) onSelectProject(found);
  };

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 bg-[#080808] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle golden amber atmospheric glow matching reference frame 00:15-00:20 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 40% at 62% 24%, rgba(245,158,11,0.16) 0%, rgba(255,59,29,0.07) 36%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="text-xs sm:text-sm tracking-[0.26em] text-[#F59E0B] font-semibold mb-2">
            Experience &amp; Creative Journey
          </p>
          <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.92] text-white uppercase">
            A Journey Through Time
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B5B5B5]">
            Dated portfolio milestones extracted directly from Riya Meshram&apos;s verified
            creative archive. Formal education and employer entries can be added directly in
            the portfolio data file whenever supplied.
          </p>
        </div>

        {/* Glowing Curved Timeline Arc clearly visible above milestone cards */}
        <div className="relative mb-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 72"
            className="hidden md:block w-full h-[72px] overflow-visible pointer-events-none mb-2"
          >
            <defs>
              <linearGradient id="journeyArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(245,158,11,0.3)" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FF3B1D" />
              </linearGradient>
              <filter id="arcGlow" x="-10%" y="-80%" width="120%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 110 56 Q 600 8 1090 42"
              fill="none"
              stroke="url(#journeyArc)"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="url(#arcGlow)"
            />
            {[
              { x: 110, y: 56 },
              { x: 355, y: 34 },
              { x: 600, y: 26 },
              { x: 845, y: 29 },
              { x: 1090, y: 42 },
            ].map((pt, idx) => {
              const active = idx === activeMilestoneIdx;
              return (
                <g key={idx}>
                  {active && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="11"
                      fill="rgba(245,158,11,0.22)"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={active ? '6' : '4'}
                    fill={active ? '#F59E0B' : '#FFFFFF'}
                    opacity={active ? 1 : 0.7}
                  />
                </g>
              );
            })}
          </svg>

          {/* Interactive Timeline Nodes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 relative z-10">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isActive = idx === activeMilestoneIdx;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => setActiveMilestoneIdx(idx)}
                  aria-pressed={isActive}
                  className={`group flex flex-col items-start p-4 text-left border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#151515] border-[#F59E0B] shadow-[0_12px_36px_rgba(245,158,11,0.18)]'
                      : 'bg-[#101010]/90 border-white/10 hover:border-white/30'
                  }`}
                >
                  <span
                    className={`font-display font-extrabold text-2xl sm:text-3xl tabular-nums leading-none ${
                      isActive ? 'text-[#F59E0B]' : 'text-white/75 group-hover:text-white'
                    }`}
                  >
                    {milestone.period}
                  </span>
                  <span className="mt-2 text-xs text-[#B5B5B5] line-clamp-2 leading-snug">
                    {milestone.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Milestone Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch p-6 sm:p-8 bg-[#151515] border border-white/10 mb-16">
          <div className="lg:col-span-5 aspect-[16/10] bg-[#080808] overflow-hidden">
            <SafeImage
              key={activeMilestone.image}
              src={activeMilestone.image}
              alt={activeMilestone.imageAlt}
              className={`w-full h-full object-cover ${
                activeMilestone.id === 'open-next' ? 'object-[50%_18%]' : 'object-center'
              }`}
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#F59E0B] font-semibold tracking-wider tabular-nums">
                {activeMilestone.period} · {activeMilestone.subtitle}
              </p>
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
                {activeMilestone.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#B5B5B5] leading-relaxed">
                {activeMilestone.description}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {activeMilestone.relatedProjectId ? (
                <button
                  type="button"
                  onClick={() => handleOpenRelated(activeMilestone.relatedProjectId)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors cursor-pointer"
                >
                  Open Related Case Study
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onInquireRole('Full-Time / Job Opportunity')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors cursor-pointer"
                >
                  Contact for Job Opportunities
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive 5-Step Creative Process */}
        <div className="py-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#FF3B1D] font-semibold mb-1.5">
                Workflow
              </p>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase">
                My Creative Process
              </h3>
            </div>
            <p className="text-sm text-[#B5B5B5] italic max-w-md">
              “Design is not just what it looks like and feels like. Design is how it works.”
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeStepIdx;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  aria-pressed={isSelected}
                  className={`p-5 text-left border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#151515] border-[#FF3B1D]'
                      : 'bg-[#0F0F0F] border-white/10 hover:border-white/25'
                  }`}
                >
                  <span className="font-display font-bold text-2xl text-[#FF3B1D] tabular-nums">
                    {step.step}
                  </span>
                  <h4 className="font-display font-bold text-xl text-white mt-1">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#B5B5B5] leading-relaxed">
                    {step.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="p-6 bg-[#151515] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs text-[#FF3B1D] font-semibold tabular-nums">
                Step {activeStep.step} · {activeStep.title}
              </p>
              <p className="mt-1.5 text-sm sm:text-base text-white/90 max-w-3xl">
                {activeStep.detail}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveStepIdx((i) => wrapIndex(i, -1, PROCESS_STEPS.length))
                }
                aria-label="Previous process step"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/20 text-white hover:border-[#FF3B1D] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStepIdx((i) => wrapIndex(i, 1, PROCESS_STEPS.length))
                }
                aria-label="Next process step"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/20 text-white hover:border-[#FF3B1D] cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* For Recruiters: Open Opportunities & Roles of Interest */}
        <div className="mt-6 pt-12 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.26em] text-[#FF3B1D] font-semibold mb-2">
              For Recruiters &amp; Creative Teams
            </p>
            <h3 className="font-display font-extrabold text-4xl sm:text-5xl text-white uppercase leading-[0.94]">
              Open to Creative Opportunities
            </h3>
            <p className="mt-4 text-sm sm:text-base text-[#B5B5B5] leading-relaxed">
              I am interested in opportunities where I can contribute my creative skills,
              visual storytelling abilities and design knowledge while growing with a
              professional team.
            </p>
            <p className="mt-3 text-xs text-[#B5B5B5]">
              Based in {OWNER_PROFILE.location}
              <span className="mx-2 text-[#FF3B1D]" aria-hidden="true">
                ·
              </span>
              Open to on-site, hybrid &amp; freelance collaboration
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onInquireRole('Full-Time / Job Opportunity')}
                className="px-6 py-3 text-xs font-semibold tracking-wider text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors cursor-pointer"
              >
                Contact for Job Opportunities
              </button>
              {OWNER_PROFILE.resumeUrl ? (
                <a
                  href={OWNER_PROFILE.resumeUrl}
                  download
                  className="px-6 py-3 text-xs font-semibold tracking-wider text-white border border-white/25 hover:border-[#FF3B1D] transition-colors"
                >
                  Download Resume
                </a>
              ) : (
                <a
                  href={`mailto:${OWNER_PROFILE.email}?subject=Resume%20Request%20%E2%80%94%20Riya%20Meshram`}
                  className="px-6 py-3 text-xs font-semibold tracking-wider text-[#B5B5B5] hover:text-white border border-white/15 hover:border-[#FF3B1D] transition-colors"
                >
                  Request Resume via Email
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.2em] text-[#B5B5B5] uppercase mb-4">
              Roles of Interest
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-white/10 border-t border-white/10">
              {ROLES_OF_INTEREST.map((role, idx) => (
                <div
                  key={role}
                  className="flex items-baseline gap-3 py-4 border-b border-white/10"
                >
                  <span className="text-xs font-semibold text-[#FF3B1D] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display font-bold text-2xl text-white">
                    {role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
