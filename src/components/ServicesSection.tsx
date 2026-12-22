import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CREATIVE_SERVICES } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onInquireService: (inquiryType: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onInquireService,
}) => {
  const [activeId, setActiveId] = useState<string>(CREATIVE_SERVICES[0].id);
  const activeService =
    CREATIVE_SERVICES.find((s) => s.id === activeId) || CREATIVE_SERVICES[0];

  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#0C0C0C] border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs sm:text-sm tracking-[0.26em] text-[#FF3B1D] font-semibold mb-2">
              What I Offer
            </p>
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.92] text-white uppercase">
              Creative Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B5B5B5] max-w-md">
            Practical design, motion, and photography solutions tailored for brands, creators,
            agencies, and businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Editorial Numbered Service List */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {CREATIVE_SERVICES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  className={`py-5 sm:py-6 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isActive ? 'bg-white/[0.02] px-3 -mx-3' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className="flex items-baseline gap-4 sm:gap-6 text-left flex-1 cursor-pointer"
                  >
                    <span
                      className={`font-display font-bold text-2xl sm:text-3xl tabular-nums transition-colors ${
                        isActive ? 'text-[#FF3B1D]' : 'text-[#B5B5B5]/60'
                      }`}
                    >
                      {service.number}
                    </span>
                    <div>
                      <h3
                        className={`font-display font-bold text-2xl sm:text-3xl tracking-tight transition-colors ${
                          isActive ? 'text-white' : 'text-white/80'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#B5B5B5] max-w-lg">
                        {service.description}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onInquireService(service.inquiryType)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white border border-white/20 hover:border-[#FF3B1D] hover:bg-[#FF3B1D] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Inquire
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Sticky Editorial Preview Visual (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="relative aspect-[4/5] bg-[#151515] border border-white/10 overflow-hidden">
              <SafeImage
                key={activeService.previewImage}
                src={activeService.previewImage}
                alt={activeService.previewAlt}
                fallbackTitle={activeService.title}
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-xs text-[#FF3B1D] font-semibold tracking-wider tabular-nums">
                  Service {activeService.number}
                </p>
                <h4 className="font-display font-bold text-3xl text-white mt-1">
                  {activeService.title}
                </h4>
                <p className="text-sm text-[#B5B5B5] mt-2 leading-relaxed">
                  {activeService.description}
                </p>
                <button
                  type="button"
                  onClick={() => onInquireService(activeService.inquiryType)}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors cursor-pointer"
                >
                  Discuss Your Project
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
