import React, { useState } from 'react';
import {
  CORE_DISCIPLINES,
  OWNER_PROFILE,
  SOFTWARE_TOOLS,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export const CreativeUniverseSection: React.FC = () => {
  const [activeCode, setActiveCode] = useState<string>(SOFTWARE_TOOLS[0].code);
  const activeTool =
    SOFTWARE_TOOLS.find((t) => t.code === activeCode) || SOFTWARE_TOOLS[0];

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 bg-[#080808] border-t border-white/10 overflow-hidden"
    >
      {/* Reference-matched glowing amber-orange orbital aura ("THE CREATIVE UNIVERSE") */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 56% 48% at 50% 42%, rgba(245,158,11,0.20) 0%, rgba(255,59,29,0.12) 34%, rgba(8,8,8,0) 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs sm:text-sm tracking-[0.28em] text-[#F59E0B] font-semibold mb-2">
            Skills &amp; Tools
          </p>
          <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.92] text-white uppercase">
            The Creative Universe
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B5B5B5]">
            Core software and creative disciplines applied across graphic design, editing,
            photography, and brand storytelling. Select any tool to explore its role.
          </p>
        </div>

        {/* Desktop Orbital Constellation Stage (direct homage to reference frame 00:06-00:13) */}
        <div className="hidden md:flex relative w-full max-w-[1040px] h-[490px] mx-auto items-center justify-center mb-8">
          {/* Glowing elliptical SVG orbit rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 500"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id="orbitGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,59,29,0.08)" />
                <stop offset="50%" stopColor="rgba(245,158,11,0.65)" />
                <stop offset="100%" stopColor="rgba(255,59,29,0.08)" />
              </linearGradient>
            </defs>
            <ellipse
              cx="500"
              cy="255"
              rx="430"
              ry="165"
              fill="none"
              stroke="url(#orbitGold)"
              strokeWidth="1.2"
              transform="rotate(-4 500 255)"
            />
            <ellipse
              cx="500"
              cy="255"
              rx="315"
              ry="120"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
              strokeDasharray="6 8"
              transform="rotate(5 500 255)"
            />
            <ellipse
              cx="500"
              cy="255"
              rx="195"
              ry="85"
              fill="none"
              stroke="rgba(245,158,11,0.28)"
              strokeWidth="1"
            />
          </svg>

          {/* Center glowing circular portrait aperture (zero raw box edges) */}
          <div className="relative z-10 w-[236px] h-[236px] rounded-full p-1.5 bg-gradient-to-b from-[#F59E0B]/70 via-[#FF3B1D]/45 to-white/10 shadow-[0_0_70px_rgba(245,158,11,0.22)] pointer-events-none">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#080808]">
              <SafeImage
                src={OWNER_PROFILE.portraits.hero}
                alt={OWNER_PROFILE.fullName}
                className="w-full h-full object-cover object-[56%_48%] scale-125 brightness-[0.88] contrast-[1.12]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, transparent 46%, rgba(8,8,8,0.68) 100%)',
                }}
              />
            </div>
          </div>

          {/* Orbiting authentic tool tiles — inner div handles float so translate(-50%,-50%) never collides */}
          {SOFTWARE_TOOLS.map((tool, idx) => {
            const isActive = tool.code === activeCode;
            const positions = [
              { left: '16%', top: '34%' }, // Ps
              { left: '84%', top: '32%' }, // Ai
              { left: '20%', top: '76%' }, // Ae
              { left: '80%', top: '75%' }, // Pr
              { left: '50%', top: '9%' }, // Cv
            ];
            const pos = positions[idx] || { left: '50%', top: '50%' };

            return (
              <div
                key={tool.code}
                style={{
                  left: pos.left,
                  top: pos.top,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute z-20"
              >
                <button
                  type="button"
                  onClick={() => setActiveCode(tool.code)}
                  onMouseEnter={() => setActiveCode(tool.code)}
                  aria-pressed={isActive}
                  style={{
                    borderColor: isActive ? tool.accentColor : 'rgba(255,255,255,0.16)',
                    boxShadow: isActive
                      ? `0 0 36px ${tool.accentColor}40, inset 0 0 18px ${tool.accentColor}16`
                      : '0 14px 30px rgba(0,0,0,0.65)',
                    animationDelay: `${idx * 0.65}s`,
                  }}
                  className="group flex items-center gap-3 px-4 py-3 bg-[#121212]/95 backdrop-blur-md border transition-colors duration-200 cursor-pointer animate-orbit-float"
                >
                  <span
                    style={{
                      color: tool.accentColor,
                      backgroundColor: tool.bgTint,
                    }}
                    className="inline-flex items-center justify-center w-10 h-10 font-display font-extrabold text-2xl tracking-tight shrink-0"
                  >
                    {tool.code}
                  </span>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white whitespace-nowrap">
                      {tool.name}
                    </p>
                    <p className="text-[11px] text-[#B5B5B5] whitespace-nowrap">
                      {tool.focus}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile Tool Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden mb-8">
          {SOFTWARE_TOOLS.map((tool) => {
            const isActive = tool.code === activeCode;
            return (
              <button
                key={tool.code}
                type="button"
                onClick={() => setActiveCode(tool.code)}
                aria-pressed={isActive}
                style={{
                  borderColor: isActive ? tool.accentColor : 'rgba(255,255,255,0.12)',
                }}
                className="flex items-center gap-3 p-4 bg-[#151515] border text-left transition-colors cursor-pointer"
              >
                <span
                  style={{ color: tool.accentColor, backgroundColor: tool.bgTint }}
                  className="inline-flex items-center justify-center w-11 h-11 font-display font-extrabold text-2xl shrink-0"
                >
                  {tool.code}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{tool.name}</p>
                  <p className="text-xs text-[#B5B5B5] truncate">{tool.focus}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tool Spotlight Readout */}
        <div
          className="max-w-3xl mx-auto p-6 sm:p-8 bg-[#151515]/90 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-5 mb-14"
          style={{ borderTopColor: activeTool.accentColor, borderTopWidth: '2px' }}
        >
          <div
            style={{ color: activeTool.accentColor, backgroundColor: activeTool.bgTint }}
            className="inline-flex items-center justify-center w-16 h-16 font-display font-extrabold text-4xl shrink-0"
          >
            {activeTool.code}
          </div>
          <div>
            <p className="text-xs text-[#F59E0B] font-semibold tracking-wider mb-1">
              Selected Tool · {activeTool.focus}
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              {activeTool.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#B5B5B5] leading-relaxed">
              {activeTool.description}
            </p>
          </div>
        </div>

        {/* 12 Core Creative Disciplines */}
        <div className="pt-10 border-t border-white/10">
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white uppercase mb-6">
            Core Creative Disciplines
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
            {CORE_DISCIPLINES.map((discipline, idx) => (
              <div
                key={discipline}
                className="flex items-baseline gap-3 py-3 border-b border-white/10"
              >
                <span className="text-xs font-semibold text-[#FF3B1D] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm sm:text-base font-medium text-white/90">
                  {discipline}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
