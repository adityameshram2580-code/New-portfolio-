import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react';
import { OWNER_PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onExploreWork: () => void;
  onContact: () => void;
  ready: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onContact,
  ready,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!ready) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
      });

      gsap.fromTo(
        titleRef.current,
        { scale: 1.06, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.15, ease: 'power3.out' }
      );
    }, sectionRef);

    const handleParallax = () => {
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(${
          1 + y * 0.00018
        })`;
      }
      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
      }
    };

    window.addEventListener('scroll', handleParallax, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleParallax);
    };
  }, [ready]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#080808] pt-24 pb-7"
    >
      {/* Full-bleed atmospheric portrait layer blended cleanly into obsidian canvas */}
      <div
        ref={portraitRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <div className="absolute inset-y-0 right-0 w-full lg:w-[66%] overflow-hidden">
          <SafeImage
            src={OWNER_PROFILE.portraits.hero}
            alt={OWNER_PROFILE.portraits.heroAlt}
            loading="eager"
            fallbackTitle={OWNER_PROFILE.fullName}
            className="w-full h-full object-cover object-[58%_30%] lg:object-[62%_28%] opacity-70 lg:opacity-85 contrast-[1.08] brightness-[0.86] saturate-[0.85]"
          />
          {/* Deep multi-directional feathered scrims removing all hard edges */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #080808 0%, rgba(8,8,8,0.88) 22%, rgba(8,8,8,0.28) 54%, rgba(8,8,8,0.72) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,8,0.78) 0%, rgba(8,8,8,0.10) 32%, rgba(8,8,8,0.22) 68%, #080808 100%)',
            }}
          />
        </div>
      </div>

      {/* Subtle warm crimson-orange cinema glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 56% 58% at 32% 48%, rgba(255,59,29,0.22) 0%, rgba(229,9,20,0.08) 44%, rgba(8,8,8,0) 76%)',
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 cinema-grain opacity-25 pointer-events-none" />

      {/* Main Content Stage — Guaranteed readable & above-the-fold at 1440x900 */}
      <div className="relative z-20 flex-1 flex flex-col justify-center w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6">
        <div className="max-w-3xl">
          {/* Hairline kicker matching reference video */}
          <div className="hero-stagger flex items-center gap-4 mb-4">
            <span className="w-10 h-px bg-[#FF3B1D]" aria-hidden="true" />
            <span className="text-xs sm:text-sm tracking-[0.32em] text-[#E5E5E5] font-medium whitespace-nowrap">
              Welcome to my world
            </span>
          </div>

          {/* Monumental Crisp Crimson-Orange Wordmark (H1) */}
          <h1
            ref={titleRef}
            className="font-display font-extrabold uppercase leading-[0.84] tracking-[-0.02em] select-none will-change-transform"
          >
            <span className="block text-[clamp(4.6rem,11.5vw,9.6rem)] text-transparent bg-clip-text bg-gradient-to-b from-[#FF6238] via-[#FF3B1D] to-[#B21015] drop-shadow-[0_10px_40px_rgba(255,59,29,0.28)]">
              {OWNER_PROFILE.firstName}
            </span>
            <span className="block text-[clamp(4.3rem,10.8vw,9.1rem)] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.65)] -mt-[0.04em]">
              {OWNER_PROFILE.lastName}
            </span>
          </h1>

          <p className="hero-stagger mt-5 font-display font-bold text-2xl sm:text-3xl tracking-wide text-white text-balance">
            {OWNER_PROFILE.subtitle}
          </p>

          <p className="hero-stagger mt-3 text-sm sm:text-base text-[#C8C8C8] max-w-xl leading-relaxed">
            {OWNER_PROFILE.heroIntro}
          </p>

          {/* Primary Actions */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors cursor-pointer whitespace-nowrap"
            >
              Explore My Work
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              type="button"
              onClick={onContact}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide text-white border border-white/30 hover:border-[#FF3B1D] bg-[#080808]/60 backdrop-blur-sm hover:bg-[#151515] transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Me
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Metadata Bar inside Hero */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="hero-stagger flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <a
              href={OWNER_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${OWNER_PROFILE.instagramHandle}`}
              className="inline-flex items-center justify-center w-9 h-9 border border-white/15 bg-[#151515]/75 text-[#B5B5B5] hover:text-white hover:border-[#FF3B1D] transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${OWNER_PROFILE.email}`}
              aria-label={`Email ${OWNER_PROFILE.email}`}
              className="inline-flex items-center justify-center w-9 h-9 border border-white/15 bg-[#151515]/75 text-[#B5B5B5] hover:text-white hover:border-[#FF3B1D] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={OWNER_PROFILE.phoneHref}
              aria-label={`Call ${OWNER_PROFILE.phoneDisplay}`}
              className="inline-flex items-center justify-center w-9 h-9 border border-white/15 bg-[#151515]/75 text-[#B5B5B5] hover:text-white hover:border-[#FF3B1D] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <span className="h-5 w-px bg-white/15 hidden sm:block" aria-hidden="true" />
          <p className="text-xs text-[#B5B5B5] hidden sm:block">
            {OWNER_PROFILE.location}
          </p>
        </div>

        {/* Center Scroll Indicator */}
        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            onExploreWork();
          }}
          aria-label="Scroll to Selected Work"
          className="group inline-flex items-center gap-2 text-[#B5B5B5] hover:text-white transition-colors"
        >
          <span className="text-[11px] tracking-[0.26em] font-medium">Scroll</span>
          <ArrowDown
            className="w-3.5 h-3.5 text-[#FF3B1D] transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>

        {/* Signature */}
        <div className="hero-stagger text-center sm:text-right">
          <p className="font-signature text-2xl sm:text-3xl text-white/95 leading-none">
            {OWNER_PROFILE.fullName}
          </p>
          <p className="text-[11px] text-[#B5B5B5] mt-0.5">{OWNER_PROFILE.tagline}</p>
        </div>
      </div>
    </section>
  );
};
