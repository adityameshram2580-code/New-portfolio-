import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS, type PortfolioProject } from './data/portfolioData';
import { IntroCurtain } from './components/IntroCurtain';
import { CursorFollower } from './components/CursorFollower';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DisciplineMarquee } from './components/DisciplineMarquee';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ShowreelSection } from './components/ShowreelSection';
import { PhotographySection } from './components/PhotographySection';
import { AboutSection } from './components/AboutSection';
import { CreativeUniverseSection } from './components/CreativeUniverseSection';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceTimelineSection } from './components/ExperienceTimelineSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';

gsap.registerPlugin(ScrollTrigger);

const INTRO_SESSION_KEY = 'rm_portfolio_intro_seen';

function shouldShowIntroInitially(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowIntroInitially);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [preselectedInquiry, setPreselectedInquiry] = useState<string | undefined>(undefined);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    }
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  }, []);

  const handleInquire = useCallback(
    (inquiryType: string) => {
      setPreselectedInquiry(inquiryType);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  // Active section tracking for floating navbar
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  // Gentle scroll-triggered section heading reveals respecting reduced motion
  useEffect(() => {
    if (showIntro) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const revealTargets = gsap.utils.toArray<HTMLElement>('main section > div > div:first-child');
      revealTargets.forEach((el) => {
        if (el.closest('#home')) return;
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, [showIntro]);

  return (
    <div className="min-h-screen bg-[#080808] text-white relative">
      <CursorFollower />

      {showIntro && <IntroCurtain onComplete={handleIntroComplete} />}

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          ready={!showIntro}
          onExploreWork={() => handleNavigate('work')}
          onContact={() => handleNavigate('contact')}
        />

        <DisciplineMarquee />

        <SelectedWorkSection onSelectProject={setSelectedProject} />

        <ShowreelSection />

        <PhotographySection />

        <AboutSection />

        <CreativeUniverseSection />

        <ServicesSection onInquireService={handleInquire} />

        <ExperienceTimelineSection
          onSelectProject={setSelectedProject}
          onInquireRole={handleInquire}
        />

        <ContactSection preselectedType={preselectedInquiry} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onInquire={handleInquire}
      />
    </div>
  );
}
