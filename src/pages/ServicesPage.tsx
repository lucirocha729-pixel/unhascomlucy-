import React, { useEffect, useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { PageId, SERVICES_DATA, ServiceItem } from '../data/siteData';
import {
  GoldenWaveBackdrop,
  LuminousGoldLine,
  ResilientImage,
  RevealOnScroll,
  TypewriterTitle,
} from '../components/Effects';
import { ServiceGlyph, WhatsAppGlyph } from '../components/LuxuryIcons';

interface ServicesPageProps {
  highlightedService?: ServiceItem['id'] | null;
  onBookService: (serviceId: ServiceItem['id']) => void;
  onNavigate: (page: PageId) => void;
}

type CategoryFilter = 'Todos' | ServiceItem['category'];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  highlightedService,
  onBookService,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('Todos');

  useEffect(() => {
    if (highlightedService) {
      setFilter('Todos');
      const el = document.getElementById(`service-card-${highlightedService}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [highlightedService]);

  const categories: CategoryFilter[] = ['Todos', 'Mãos & Unhas', 'Pés & Spa', 'Bem-estar'];

  const filteredServices =
    filter === 'Todos'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === filter);

  return (
    <div className="relative pb-20">
      <section className="relative overflow-hidden pt-12 pb-14 lg:pt-16 lg:pb-18">
        <GoldenWaveBackdrop className="absolute -bottom-12 left-0 w-full h-48 opacity-60" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <TypewriterTitle
            plainPrefix="NOSSOS"
            goldHighlight="SERVIÇOS"
            as="h1"
            className="text-4xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-[0.03em]"
          />
          <p className="mt-4 max-w-[60ch] text-base sm:text-lg text-[#D6C7AF]">
            Cuidado completo para suas mãos e pés, unindo estética refinada e momentos de
            relaxamento profundo.
          </p>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar serviços por categoria"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#D4AF37]/25 bg-[#0D0A07]/90 p-1.5"
          >
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-[#F5DFA0] to-[#D4AF37] text-[#120D06] font-semibold shadow-sm'
                      : 'text-[#D6C7AF] hover:text-[#F7F2E8] hover:bg-[#19130C]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* Detailed Service Cards */}
      <section className="py-14 lg:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-8">
          {filteredServices.map((service, idx) => {
            const isHighlighted = highlightedService === service.id;
            return (
              <RevealOnScroll key={service.id} delay={idx * 0.05}>
                <article
                  id={`service-card-${service.id}`}
                  className={`luxury-card overflow-hidden rounded-3xl transition-all ${
                    isHighlighted ? 'border-[#F5DFA0]/75 ring-1 ring-[#F5DFA0]/30' : ''
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Media Frame */}
                    <div className="group relative lg:col-span-5 min-h-[260px] sm:min-h-[320px] overflow-hidden bg-[#0A0806]">
                      <ResilientImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        containerClassName="h-full w-full min-h-[260px]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060504]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0C0906]/70"
                      />
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#15100A]">
                              <ServiceGlyph type={service.iconType} className="w-8 h-8" />
                            </div>
                            <div>
                              <span className="text-xs text-[#CBB58D]">
                                {service.category} · {service.shortSubtitle}
                              </span>
                              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F5DFA0]">
                                {service.title}
                              </h2>
                            </div>
                          </div>
                        </div>

                        <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#E2D6C3]">
                          {service.description}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.carePoints.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D1C1A6]"
                            >
                              <Check className="w-4 h-4 shrink-0 text-[#D4AF37] mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="text-xs sm:text-sm text-[#B8A27C]">
                          <p className="font-medium text-[#E8CA74]">
                            Valores e duração sob consulta
                          </p>
                          <p>Espaço preparado para tabela oficial de valores</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onBookService(service.id)}
                          className="btn-gold-luxury inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
                        >
                          <WhatsAppGlyph className="w-4 h-4" />
                          <span>Agendar {service.title}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>
    </div>
  );
};
