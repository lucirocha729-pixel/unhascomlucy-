import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GalleryItem, INITIAL_GALLERY_ITEMS, PageId } from '../data/siteData';
import {
  GoldenWaveBackdrop,
  LuminousGoldLine,
  ResilientImage,
  RevealOnScroll,
  TypewriterTitle,
} from '../components/Effects';
import { LotusLogo, WhatsAppGlyph } from '../components/LuxuryIcons';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

type GalleryCategory = 'Todos' | GalleryItem['category'];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<GalleryCategory>('Todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const manicureCount = INITIAL_GALLERY_ITEMS.filter((i) => i.category === 'Manicure').length;
  const pedicureCount = INITIAL_GALLERY_ITEMS.filter((i) => i.category === 'Pedicure').length;

  const categories: { id: GalleryCategory; label: string; count: number }[] = [
    { id: 'Todos', label: 'Todos os Trabalhos', count: INITIAL_GALLERY_ITEMS.length },
    { id: 'Manicure', label: 'Manicure', count: manicureCount },
    { id: 'Pedicure', label: 'Pedicure', count: pedicureCount },
  ];

  const visibleItems =
    filter === 'Todos'
      ? INITIAL_GALLERY_ITEMS
      : INITIAL_GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="relative pb-20">
      <section className="relative overflow-hidden pt-12 pb-14 lg:pt-16">
        <GoldenWaveBackdrop className="absolute -bottom-12 left-0 w-full h-48 opacity-60" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <TypewriterTitle
            plainPrefix="NOSSA"
            goldHighlight="GALERIA"
            as="h1"
            className="text-4xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-[0.03em]"
          />
          <p className="mt-4 max-w-[64ch] text-base sm:text-lg text-[#D6C7AF]">
            Trabalhos reais realizados por Lucy, organizados por categoria com inspirações de
            estilo, cores e ocasiões de uso.
          </p>

          {/* Interactive Service Category Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar trabalhos reais por serviço"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#D4AF37]/25 bg-[#0D0A07]/90 p-1.5"
          >
            {categories.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setFilter(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all tabular-nums ${
                    active
                      ? 'bg-gradient-to-r from-[#F5DFA0] to-[#D4AF37] text-[#120D06] font-semibold'
                      : 'text-[#D6C7AF] hover:text-[#F7F2E8] hover:bg-[#19130C]'
                  }`}
                >
                  {cat.label} · {cat.count}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      <section className="py-14 lg:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleItems.map((item, idx) => (
              <RevealOnScroll key={item.id} delay={Math.min(idx * 0.03, 0.18)}>
                <article className="luxury-card group flex h-full flex-col overflow-hidden rounded-3xl">
                  {/* Large, Sharp Photo Frame with Zoom Option */}
                  <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-[#080604]">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Ampliar fotografia: ${item.styleName}`}
                      className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DFA0]"
                    >
                      <ResilientImage
                        src={item.image}
                        alt={`${item.styleName} — ${item.category} por Lucy`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        containerClassName="h-full w-full"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Ampliar foto de ${item.styleName}`}
                      className="absolute bottom-3 right-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#F5DFA0]/50 bg-[#060504]/85 px-3.5 py-1.5 text-xs font-medium text-[#F5DFA0] backdrop-blur-md transition-all hover:border-[#F5DFA0] hover:bg-[#151009]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Ampliar</span>
                    </button>
                  </div>

                  {/* Structured 6-Field Smart Editorial Presentation */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#CBB58D]">
                        <span className="font-medium text-[#E8CA74]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.shapeAndFinish}</span>
                      </div>

                      <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#F5DFA0]">
                        {item.styleName}
                      </h2>

                      <dl className="mt-4 space-y-2.5 text-xs sm:text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-semibold text-[#F5DFA0]">Descrição: </dt>
                          <dd className="inline text-[#DFD3BF]">{item.description}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#F5DFA0]">Sobre a cor: </dt>
                          <dd className="inline text-[#DFD3BF]">{item.aboutColor}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#F5DFA0]">Curiosidade: </dt>
                          <dd className="inline text-[#CBB58D]">{item.curiosity}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#F5DFA0]">Quando usar: </dt>
                          <dd className="inline text-[#DFD3BF]">{item.whenToUse}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#F5DFA0]">Combina com: </dt>
                          <dd className="inline text-[#CBB58D]">{item.pairsWith}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#D4AF37]/18 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="text-xs font-medium text-[#E8CA74] hover:text-[#FFF0BD] transition-colors"
                      >
                        Ampliar fotografia
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('agendamento')}
                        className="btn-gold-outline inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap"
                      >
                        <WhatsAppGlyph className="w-3.5 h-3.5" />
                        <span>Inspirar meu horário</span>
                      </button>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>

          {/* Bottom Callout */}
          <RevealOnScroll className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#D4AF37]/25 bg-[#0D0A06]/80 p-7 sm:flex-row">
            <div className="flex items-center gap-4">
              <LotusLogo className="w-10 h-8 shrink-0" />
              <div>
                <h2 className="font-display text-2xl font-medium text-[#F5DFA0]">
                  Encontrou sua próxima inspiração?
                </h2>
                <p className="text-xs sm:text-sm text-[#CBB58D]">
                  Agende seu horário pelo WhatsApp e escolha sua tonalidade favorita com a Lucy.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('agendamento')}
              className="btn-gold-luxury inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <WhatsAppGlyph className="w-4 h-4" />
              <span>Agendar Horário</span>
            </button>
          </RevealOnScroll>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal with Enlarged Photo + Complete Details */}
      <AnimatePresence>
        {lightboxIndex !== null && activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040302]/94 p-3 sm:p-6 backdrop-blur-xl"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Visualização ampliada: ${activeLightboxItem.styleName}`}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-5xl max-h-[92vh] grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#0B0805] shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar visualização"
                className="absolute top-3.5 right-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#060504]/85 text-[#F5DFA0] hover:bg-[#1A130B]"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Enlarged Sharp Image */}
              <div className="relative lg:col-span-7 min-h-[300px] sm:min-h-[420px] lg:min-h-[540px] bg-[#050403] flex items-center justify-center">
                <ResilientImage
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.styleName}
                  className="max-h-[75vh] lg:max-h-[88vh] w-full object-contain"
                  containerClassName="h-full w-full"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      aria-label="Trabalho anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#060504]/80 text-[#F5DFA0] hover:border-[#F5DFA0]"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                      }
                      aria-label="Próximo trabalho"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#060504]/80 text-[#F5DFA0] hover:border-[#F5DFA0]"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Editorial Details Pane */}
              <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D4AF37]/25 p-6 sm:p-8">
                <div>
                  <div className="text-xs text-[#CBB58D]">
                    <span className="font-semibold text-[#E8CA74]">
                      {activeLightboxItem.category}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{activeLightboxItem.shapeAndFinish}</span>
                  </div>

                  <h3 className="mt-2 font-display text-3xl font-medium text-[#F5DFA0] pr-8">
                    {activeLightboxItem.styleName}
                  </h3>

                  <dl className="mt-5 space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="font-semibold text-[#F5DFA0]">Descrição</dt>
                      <dd className="text-[#DFD3BF]">{activeLightboxItem.description}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#F5DFA0]">Sobre a cor</dt>
                      <dd className="text-[#DFD3BF]">{activeLightboxItem.aboutColor}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#F5DFA0]">Curiosidade</dt>
                      <dd className="text-[#CBB58D]">{activeLightboxItem.curiosity}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#F5DFA0]">Quando usar</dt>
                      <dd className="text-[#DFD3BF]">{activeLightboxItem.whenToUse}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#F5DFA0]">Combina com</dt>
                      <dd className="text-[#CBB58D]">{activeLightboxItem.pairsWith}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-5 border-t border-[#D4AF37]/20 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#A8926E] tabular-nums">
                    {lightboxIndex + 1} / {visibleItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(null);
                      onNavigate('agendamento');
                    }}
                    className="btn-gold-luxury inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap"
                  >
                    <WhatsAppGlyph className="w-4 h-4" />
                    <span>Agendar este estilo</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
