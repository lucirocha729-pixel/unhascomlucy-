import React from 'react';
import { Calendar, ChevronRight, Camera, Instagram, ExternalLink } from 'lucide-react';
import {
  ASSETS,
  INITIAL_GALLERY_ITEMS,
  OFFICIAL_CONTACT,
  PageId,
  PILLARS_ABOUT,
  SERVICES_DATA,
  ServiceItem,
  WHY_CHOOSE_ITEMS,
} from '../data/siteData';
import {
  GoldenWaveBackdrop,
  LuminousGoldLine,
  ResilientImage,
  RevealOnScroll,
  TypewriterTitle,
} from '../components/Effects';
import { LotusLogo, PillarGlyph, ServiceGlyph, WhatsAppGlyph } from '../components/LuxuryIcons';

interface HomePageProps {
  onNavigate: (page: PageId, selectedService?: ServiceItem['id']) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const galleryPreview = INITIAL_GALLERY_ITEMS.filter((item) => item.featuredOnHome).slice(0, 5);

  return (
    <div className="relative">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Radial atmospheric glow behind hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-[#D4AF37]/12 blur-[140px]"
        />
        <GoldenWaveBackdrop className="absolute bottom-6 left-0 w-full h-56 opacity-75" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[820px] flex-col items-center text-center py-4 sm:py-8">
            <TypewriterTitle
              plainPrefix="SEU MOMENTO DE"
              goldHighlight="CUIDADO COMEÇA AQUI."
              as="h1"
              className="text-[2.25rem] sm:text-[3.15rem] lg:text-[4rem] font-medium leading-[1.08] uppercase tracking-[0.02em]"
              speedMs={30}
            />

            <p className="mt-5 max-w-[54ch] text-base sm:text-lg leading-relaxed text-[#E3D7C3]">
              Beleza, saúde estética das unhas e bem-estar em um atendimento pensado
              especialmente para você.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('agendamento')}
                className="btn-gold-luxury group inline-flex min-h-[50px] items-center gap-3 rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 shadow-[0_10px_28px_rgba(212,175,55,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(245,223,160,0.45)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF0BD]"
              >
                <Calendar className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                <span>AGENDAR SEU HORÁRIO</span>
                <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('servicos')}
                className="btn-gold-outline inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>Explorar Serviços</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 flex flex-col items-center">
              <p className="font-display italic text-xl sm:text-2xl text-[#E8CA74]">
                Unhas com Lucy — Cuidado em cada detalhe.
              </p>
              <div className="mt-2 w-48 gold-line-sweep" aria-hidden="true" />
            </div>
          </div>

          {/* 2. FLOATING 4-COLUMN SERVICES STRIP */}
          <RevealOnScroll delay={0.12} className="mt-10 lg:mt-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES_DATA.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onNavigate('servicos', service.id)}
                  className="luxury-card group relative flex flex-col items-center justify-between rounded-2xl p-6 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DFA0]"
                >
                  <div className="icon-ambient-float mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/8 border border-[#D4AF37]/25 transition-transform duration-300 group-hover:scale-110">
                    <ServiceGlyph type={service.iconType} className="w-8 h-8" />
                  </div>

                  <h2 className="font-display text-2xl font-medium text-[#F7F2E8] transition-colors group-hover:text-[#F5DFA0]">
                    {service.title}
                  </h2>

                  <div className="mt-2 flex w-full items-center justify-center gap-3">
                    <span className="text-xs sm:text-sm text-[#CBB58D]">
                      {service.shortSubtitle}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F5DFA0] to-[#B6892B] text-[#120D06] transition-transform duration-200 group-hover:translate-x-0.5">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 3. SOBRE A LUCY SECTION */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-24 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Portrait Column */}
            <RevealOnScroll className="lg:col-span-4">
              <div className="group relative mx-auto max-w-[340px] lg:max-w-none overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#0C0906] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                <div className="aspect-[3/4] overflow-hidden">
                  <ResilientImage
                    src={ASSETS.lucyPortrait}
                    alt="Lucy Rocha — Profissional de manicure, pedicure e cuidados das unhas"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    containerClassName="h-full w-full"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060504]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between">
                  <span className="font-display text-lg font-semibold tracking-wider text-[#F5DFA0]">
                    UNHAS COM LUCY
                  </span>
                  <LotusLogo className="w-7 h-6" />
                </div>
              </div>
            </RevealOnScroll>

            {/* Bio Copy Column */}
            <RevealOnScroll delay={0.1} className="lg:col-span-4">
              <p className="font-display italic text-3xl gold-shimmer-text">Lucy Rocha</p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#F7F2E8] [text-wrap:balance]">
                Beleza em cada detalhe.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D9CDB9]">
                Profissional apaixonada por cuidar das suas unhas, pés e bem-estar. Meu
                compromisso é oferecer um atendimento personalizado, com qualidade, higiene e
                muito carinho.
              </p>
              <p className="mt-3 text-xs sm:text-sm text-[#A99572]">
                Conheça sua trajetória completa, qualificações e atendimento em Santo André.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('profissional')}
                  className="btn-gold-outline inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DFA0]"
                >
                  <span>Conhecer a Profissional</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </RevealOnScroll>

            {/* 4 Pillars Column */}
            <RevealOnScroll delay={0.18} className="lg:col-span-4">
              <div className="luxury-card rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col divide-y divide-[#D4AF37]/15">
                  {PILLARS_ABOUT.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#151009] transition-transform duration-300 group-hover:scale-105">
                        <PillarGlyph type={pillar.icon} className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-medium text-[#F5DFA0]">
                          {pillar.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#CBB58D]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 4. POR QUE ESCOLHER UNHAS COM LUCY */}
      <section className="relative py-14 lg:py-20 bg-[#080604]/80">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight text-[#F7F2E8] [text-wrap:balance]">
                Por que escolher{' '}
                <span className="gold-shimmer-text">Unhas com Lucy?</span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#CBB58D]">
                Porque você merece o melhor cuidado!
              </p>
            </RevealOnScroll>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[#D4AF37]/20">
                {WHY_CHOOSE_ITEMS.map((item, idx) => (
                  <RevealOnScroll
                    key={item.title}
                    delay={idx * 0.06}
                    className="group flex flex-col items-center px-3 py-4 text-center"
                  >
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#120D08] transition-all duration-300 group-hover:border-[#F5DFA0]/70 group-hover:scale-105">
                      <PillarGlyph type={item.icon} className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-lg font-medium text-[#F7F2E8]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#B6A17B]">
                      {item.subtitle}
                    </p>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 5. NOSSA GALERIA PREVIEW */}
      <section className="relative py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-4 w-full max-w-md">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
              <h2 className="font-display text-3xl sm:text-4xl font-medium gold-shimmer-text">
                Nossa Galeria
              </h2>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
            </div>
            <p className="mt-2 text-sm text-[#CBB58D]">
              Inspirações reais dos atendimentos realizados por Lucy
            </p>
          </RevealOnScroll>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {galleryPreview.map((item, idx) => (
              <RevealOnScroll key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => onNavigate('galeria')}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0D0A07] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DFA0]"
                >
                  <ResilientImage
                    src={item.image || ''}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    containerClassName="h-full w-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060504]/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-3">
                    <span className="text-xs font-medium text-[#F5DFA0] line-clamp-1">
                      {item.title}
                    </span>
                  </div>
                </button>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('galeria')}
              className="btn-gold-outline inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium whitespace-nowrap"
            >
              <Camera className="w-4 h-4" />
              <span>Explorar Galeria Completa</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 6. CONTATO E REDES SOCIAIS */}
      <section id="contato-redes-sociais" className="relative py-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center">
            <div className="flex items-center justify-center gap-4 mx-auto max-w-md">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
              <h2 className="font-display text-3xl sm:text-4xl font-medium gold-shimmer-text">
                Contato e Redes Sociais
              </h2>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
            </div>
            <p className="mt-2 text-sm sm:text-base text-[#CBB58D]">
              Fale diretamente com Lucy Rocha ou acompanhe os trabalhos recentes no Instagram
            </p>
          </RevealOnScroll>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* WhatsApp Oficial */}
            <RevealOnScroll>
              <div className="luxury-card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#19A74E]/20 to-[#0E0B07] text-[#F5DFA0] shadow-[0_0_20px_rgba(212,175,55,0.16)]">
                    <WhatsAppGlyph className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#CBB58D] uppercase">
                      Telefone / WhatsApp
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#F5DFA0]">
                      {OFFICIAL_CONTACT.whatsappDisplay}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#D6C7AF]">
                      Atendimento direto para dúvidas, disponibilidade e agendamento de horários.
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <a
                    href={OFFICIAL_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-luxury inline-flex w-full min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm sm:text-base font-semibold whitespace-nowrap"
                  >
                    <WhatsAppGlyph className="w-5 h-5" />
                    <span>Fale comigo pelo WhatsApp</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </RevealOnScroll>

            {/* Instagram Oficial */}
            <RevealOnScroll delay={0.08}>
              <div className="luxury-card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#151009] text-[#F5DFA0] shadow-[0_0_20px_rgba(212,175,55,0.16)]">
                    <Instagram className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#CBB58D] uppercase">
                      Instagram Oficial
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#F5DFA0]">
                      {OFFICIAL_CONTACT.instagramHandle}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#D6C7AF]">
                      Inspirações reais, novidades do estúdio e cuidados diários com as unhas.
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <a
                    href={OFFICIAL_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-outline inline-flex w-full min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm sm:text-base font-semibold whitespace-nowrap"
                  >
                    <Instagram className="w-5 h-5" />
                    <span>Conheça meu Instagram</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 7. PREPARED SPACE FOR REAL TESTIMONIALS (No invented reviews!) */}
      <section className="relative py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="luxury-card rounded-3xl p-8 sm:p-10 text-center">
            <div className="flex items-center justify-center gap-4 mx-auto max-w-sm">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
              <h2 className="font-display text-2xl sm:text-3xl font-medium gold-shimmer-text">
                Depoimentos
              </h2>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
            </div>

            <p className="mt-4 font-display italic text-xl sm:text-2xl text-[#EFE6D5]">
              “Espaço reservado para relatos reais de clientes atendidas por Lucy.”
            </p>
            <p className="mt-2 mx-auto max-w-[58ch] text-xs sm:text-sm leading-relaxed text-[#B6A17B]">
              Prezando pela transparência e autenticidade, esta seção está preparada para receber
              avaliações reais e autorizadas após os atendimentos.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* 7. BOTTOM CONVERSION BANNER */}
      <section className="relative overflow-hidden py-16">
        <GoldenWaveBackdrop className="absolute inset-0 w-full h-full opacity-70" />
        <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#D4AF37]/30 bg-[#0D0A06]/80 p-8 sm:p-10 backdrop-blur-xl md:flex-row">
            <div className="flex items-center gap-5 text-center md:text-left flex-col md:flex-row">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#17110A] text-[#F5DFA0]">
                <Calendar className="w-7 h-7" />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F7F2E8]">
                  Agende já seu horário!
                </h2>
                <p className="mt-1 text-sm sm:text-base text-[#CBB58D]">
                  Cuide de você. Você merece um momento especial de atenção e bem-estar.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('agendamento')}
              className="btn-gold-luxury inline-flex min-h-[48px] items-center gap-3 rounded-full px-7 py-3 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0"
            >
              <WhatsAppGlyph className="w-5 h-5" />
              <span>Falar pelo WhatsApp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};
