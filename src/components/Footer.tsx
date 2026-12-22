import React from 'react';
import { ArrowUp, Instagram, Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, OWNER_PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#080808] border-t border-white/10 py-12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display font-extrabold text-3xl text-white tracking-tight"
            >
              RM<span className="text-[#FF3B1D]">.</span>
            </a>
            <p className="mt-1 text-sm font-medium text-white">
              {OWNER_PROFILE.fullName}
            </p>
            <p className="text-xs text-[#B5B5B5] mt-0.5">
              {OWNER_PROFILE.tagline} · {OWNER_PROFILE.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-xs sm:text-sm text-[#B5B5B5] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={OWNER_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-[#B5B5B5] hover:text-white hover:border-[#FF3B1D] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${OWNER_PROFILE.email}`}
              aria-label="Email"
              className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-[#B5B5B5] hover:text-white hover:border-[#FF3B1D] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={OWNER_PROFILE.phoneHref}
              aria-label="Phone"
              className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-[#B5B5B5] hover:text-white hover:border-[#FF3B1D] transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to top"
              className="inline-flex items-center justify-center w-9 h-9 border border-white/15 bg-[#151515] text-white hover:border-[#FF3B1D] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#B5B5B5]">
          <p>© 2026 {OWNER_PROFILE.fullName}. All rights reserved.</p>
          <p>{OWNER_PROFILE.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
};
