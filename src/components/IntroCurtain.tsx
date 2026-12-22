import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { OWNER_PROFILE } from '../data/portfolioData';

interface IntroCurtainProps {
  onComplete: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'reveal' | 'sweep' | 'exit'>('reveal');

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('sweep'), 550);
    const t2 = window.setTimeout(() => setPhase('exit'), 2100);
    const t3 = window.setTimeout(() => onComplete(), 2750);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase('exit');
    window.setTimeout(onComplete, 260);
  };

  return (
    <div
      role="dialog"
      aria-label="Portfolio Introduction"
      aria-modal="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === 'exit' ? 'opacity-0 -translate-y-6 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Subtle crimson core glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,59,29,0.22) 0%, rgba(229,9,20,0.06) 35%, transparent 68%)',
        }}
      />

      {/* Light sweep beam */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 w-[40vw] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none ${
          phase === 'sweep' ? 'animate-light-sweep' : 'opacity-0'
        }`}
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div
          className={`flex items-center gap-4 mb-5 transition-all duration-700 ${
            phase === 'reveal' ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
          }`}
        >
          <span className="w-10 h-px bg-[#FF3B1D]" aria-hidden="true" />
          <span className="text-xs tracking-[0.38em] text-[#B5B5B5] font-medium">
            Welcome to my world
          </span>
          <span className="w-10 h-px bg-[#FF3B1D]" aria-hidden="true" />
        </div>

        <div className="overflow-hidden">
          <p
            className={`font-display font-extrabold text-6xl sm:text-8xl md:text-[9.5rem] leading-[0.86] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FF542E] via-[#FF3B1D] to-[#9E0B0F] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              phase === 'reveal' ? 'translate-y-full' : 'translate-y-0'
            }`}
          >
            {OWNER_PROFILE.firstName} {OWNER_PROFILE.lastName}
          </p>
        </div>

        <p
          className={`mt-5 text-sm sm:text-base tracking-[0.22em] text-white/80 font-medium transition-opacity duration-700 delay-300 ${
            phase === 'reveal' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {OWNER_PROFILE.subtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-8 right-8 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider text-[#B5B5B5] hover:text-white border border-white/15 hover:border-[#FF3B1D]/60 bg-[#151515]/80 transition-colors cursor-pointer whitespace-nowrap"
      >
        Skip Intro
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
