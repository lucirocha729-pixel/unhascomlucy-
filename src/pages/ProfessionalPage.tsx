import React, { useState } from 'react';
import { ExternalLink, MapPin, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { buildWhatsAppUrl, PageId } from '../data/siteData';
import {
  GoldenWaveBackdrop,
  LuminousGoldLine,
  ResilientImage,
  RevealOnScroll,
  TypewriterTitle,
} from '../components/Effects';
import { LotusLogo, PillarGlyph, ServiceGlyph, WhatsAppGlyph } from '../components/LuxuryIcons';

interface ProfessionalPageProps {
  whatsappNumber: string;
  onNavigate: (page: PageId) => void;
}

interface TimelineStage {
  step: string;
  title: string;
  summary: string;
  context: string;
}

const TIMELINE_STAGES: TimelineStage[] = [
  {
    step: '01',
    title: 'AOS 30 ANOS — UMA NOVA DECISÃO',
    summary: 'Início da transformação pessoal e profissional.',
    context:
      'Após dedicar sua vida aos cuidados com a família e o lar, decidiu desenvolver suas próprias habilidades, investindo cerca de três anos em estudos e formação profissional.',
  },
  {
    step: '02',
    title: 'STUDIO W — PRIMEIRA EXPERIÊNCIA',
    summary: 'Início da carreira como manicure e pedicure.',
    context:
      'Onde deu seus primeiros passos práticos no atendimento ao público, construindo base sólida em cuidado estético de mãos e pés durante dois anos.',
  },
  {
    step: '03',
    title: 'JAQUE E JANINE — TRÊS ANOS DE APERFEIÇOAMENTO',
    summary: 'Experiência profissional e realização de cursos.',
    context:
      'Três anos atuando e realizando cursos no renomado salão, aprofundando técnicas e elevando a qualidade de seu trabalho.',
  },
  {
    step: '04',
    title: 'STUDIO GARDEN — 14 ANOS DE HISTÓRIA',
    summary: 'Empreendedorismo, CNPJ próprio e consolidação profissional.',
    context:
      'Tornou-se empresária com CNPJ próprio e firmou suas raízes ao longo de 14 anos, unindo técnica, confiança e ampliação de conhecimentos em bem-estar.',
  },
  {
    step: '05',
    title: 'ON STUDIO HAIR — NOVA FASE',
    summary: 'Atendimento atual em Santo André.',
    context:
      'Hoje atende suas clientes como profissional independente no bairro Jardim, em Santo André, levando sua bagagem completa de cuidado e dedicação.',
  },
];

const SPECIALTY_CARDS = [
  {
    title: 'MANICURE E PEDICURE',
    description:
      'Técnicas profissionais de cuidado, preparação, esmaltação e acabamento das unhas.',
    icon: <ServiceGlyph type="manicure" className="w-7 h-7" />,
  },
  {
    title: 'TÉCNICAS AVANÇADAS',
    description:
      'Aperfeiçoamento de técnicas de manicure e pedicure, com atenção aos detalhes e à qualidade do atendimento.',
    icon: <PillarGlyph type="diamond" className="w-6 h-6" />,
  },
  {
    title: 'SAÚDE DAS UNHAS',
    description:
      'Conhecimentos voltados aos cuidados, à preservação e à manutenção da saúde das unhas.',
    icon: <PillarGlyph type="shield" className="w-6 h-6" />,
  },
  {
    title: 'REFLEXOLOGIA PODAL',
    description:
      'Técnicas de estimulação de pontos dos pés associadas ao relaxamento e bem-estar.',
    icon: <ServiceGlyph type="reflexologia" className="w-7 h-7" />,
  },
  {
    title: 'MASSAGEM',
    description:
      'Cuidados voltados ao relaxamento e à experiência de bem-estar.',
    icon: <PillarGlyph type="heart" className="w-6 h-6" />,
  },
  {
    title: 'SPA DOS PÉS',
    description:
      'Experiência de cuidado, hidratação, relaxamento e atenção especial aos pés.',
    icon: <ServiceGlyph type="spa" className="w-7 h-7" />,
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Alameda+S%C3%A3o+Caetano+226+Jardim+Santo+Andr%C3%A9+SP';

export const ProfessionalPage: React.FC<ProfessionalPageProps> = ({
  whatsappNumber,
  onNavigate,
}) => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(3);

  const directWhatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Olá Lucy! Conheci sua trajetória no site e gostaria de agendar meu horário no On Studio Hair.'
  );

  return (
    <div className="relative">
      {/* 1. ABERTURA DA PÁGINA — FOTO 1 COMO PROTAGONISTA */}
      <section className="relative overflow-hidden bg-[#060504] pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/3 h-[480px] w-[480px] rounded-full bg-[#D4AF37]/12 blur-[140px]"
        />
        <GoldenWaveBackdrop className="absolute bottom-4 left-0 w-full h-48 opacity-65" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Title & Intro */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#E8CA74]">
                MANICURE • PEDICURE • ESPECIALISTA EM CUIDADOS DAS UNHAS
              </p>

              <TypewriterTitle
                goldHighlight="LUCY ROCHA"
                as="h1"
                className="mt-3 text-4xl sm:text-5xl lg:text-[4.25rem] font-medium uppercase tracking-[0.04em]"
                speedMs={40}
              />

              <p className="mt-6 max-w-[54ch] text-base sm:text-lg lg:text-[1.15rem] leading-relaxed text-[#EDE3D2]">
                “Uma história construída com coragem, dedicação e constante aperfeiçoamento. Lucy
                Rocha transformou uma nova etapa da vida em uma carreira de sucesso, dedicando anos
                ao estudo, à experiência profissional e ao cuidado com suas clientes.”
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-luxury inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <WhatsAppGlyph className="w-5 h-5" />
                  <span>Agendar meu horário</span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                <a
                  href="#historia-completa-lucy"
                  className="btn-gold-outline inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap"
                >
                  <span>Ler história completa</span>
                </a>
              </div>
            </div>

            {/* FOTO 1 — Apresentação Principal */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="group relative mx-auto max-w-[430px] sm:max-w-[460px] lg:max-w-[480px] overflow-hidden rounded-[2rem] border border-[#D4AF37]/45 bg-[#0C0906] shadow-[0_32px_85px_rgba(0,0,0,0.92),0_0_45px_rgba(212,175,55,0.14)]">
                <div className="aspect-[2/3] overflow-hidden">
                  <ResilientImage
                    src="/assets/profissional/lucy_foto_01.jpg"
                    alt="Lucy Rocha — Manicure, Pedicure e Especialista em Cuidados das Unhas"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    containerClassName="h-full w-full"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060504]/50 via-transparent to-[#F5DFA0]/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-[#F5DFA0]/25"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 2. A HISTÓRIA COMPLETA DE LUCY ROCHA — FOTO 2 + TODAS AS ETAPAS */}
      <section
        id="historia-completa-lucy"
        className="relative bg-[#F6F1E7] py-16 lg:py-24 text-[#1E1710]"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* FOTO 2 — História e Trajetória (sticky em desktop para acompanhar leitura) */}
            <RevealOnScroll className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="group relative mx-auto max-w-[440px] overflow-hidden rounded-[1.75rem] border border-[#B89030]/45 bg-[#EAE1D0] shadow-[0_26px_65px_rgba(30,23,16,0.18)]">
                <div className="aspect-square overflow-hidden">
                  <ResilientImage
                    src="/assets/profissional/lucy_foto_02.jpg"
                    alt="Lucy Rocha — História e trajetória profissional"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    containerClassName="h-full w-full"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A140D]/20 via-transparent to-[#F5DFA0]/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/40"
                />
              </div>
            </RevealOnScroll>

            {/* Texto Completo da Trajetória */}
            <RevealOnScroll delay={0.08} className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#8E6718] uppercase">
                A História de Lucy Rocha
              </p>

              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-[#1A140D] [text-wrap:balance]">
                UMA HISTÓRIA DE TRANSFORMAÇÃO, CORAGEM E CONQUISTAS.
              </h2>

              <div className="mt-7 space-y-4 max-w-[64ch] text-base sm:text-[1.05rem] leading-relaxed text-[#362A1E]">
                <p>
                  Lucy sempre foi uma mulher dedicada à família. Durante boa parte de sua vida, seu
                  principal papel foi cuidar de seu lar e das pessoas que amava.
                </p>
                <p>
                  Até os 30 anos, sua trajetória era bastante diferente daquela que construiria
                  posteriormente.
                </p>
                <p>
                  As reviravoltas da vida trouxeram novos desafios e, junto deles, uma decisão que
                  mudaria sua história: começar a trabalhar, desenvolver suas próprias habilidades e
                  construir uma profissão.
                </p>
                <p>
                  Foi o início de uma jornada de estudos, dedicação e aperfeiçoamento. Lucy investiu
                  aproximadamente três anos em formação e desenvolvimento profissional,
                  aprofundando seus conhecimentos nos segmentos em que atua.
                </p>
                <p>
                  Sua primeira experiência profissional aconteceu no{' '}
                  <strong className="font-semibold text-[#1A140D]">Studio W</strong>, onde começou
                  a trabalhar como manicure e pedicure.
                </p>
                <p>
                  Após dois anos, surgiu uma oportunidade especial: trabalhar e realizar cursos no
                  renomado salão{' '}
                  <strong className="font-semibold text-[#1A140D]">Jaque e Janine</strong>. Foram
                  três anos de aprendizado, experiência e aperfeiçoamento, que contribuíram
                  significativamente para sua evolução profissional.
                </p>
                <p>
                  Em seguida, Lucy deu um passo importante em sua independência: tornou-se
                  empresária, formalizando sua atividade com CNPJ próprio e iniciando uma longa
                  trajetória no{' '}
                  <strong className="font-semibold text-[#1A140D]">Studio Garden</strong>.
                </p>
                <p>
                  Foi nesse espaço que estabeleceu suas raízes profissionais. Durante 14 anos,
                  construiu relacionamentos, conquistou experiência, desenvolveu sua identidade
                  profissional e consolidou sua atuação na área da beleza.
                </p>
                <p className="font-medium text-[#1A140D]">
                  Mas sua busca por conhecimento nunca parou.
                </p>
                <p>
                  Ao longo desses anos, ampliou suas qualificações para oferecer cuidados cada vez
                  mais completos, incorporando conhecimentos de saúde das unhas, técnicas avançadas
                  de manicure e pedicure, reflexologia podal, massagens e SPA dos pés.
                </p>
                <p>
                  Hoje, Lucy vive uma nova etapa de sua trajetória, atendendo suas clientes no{' '}
                  <strong className="font-semibold text-[#1A140D]">On Studio Hair</strong>,
                  localizado no bairro Jardim, em Santo André.
                </p>
                <p className="font-medium text-[#1A140D]">
                  Uma carreira construída ao longo de muitos anos, com dedicação,
                  empreendedorismo, experiência e compromisso com cada pessoa que confia em seu
                  trabalho.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 3. LINHA DO TEMPO PROFISSIONAL INTERATIVA (5 ETAPAS) */}
      <section className="relative overflow-hidden bg-[#080604] py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/8 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E8CA74] uppercase">
              Evolução Profissional
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-medium gold-shimmer-text">
              Linha do Tempo Profissional
            </h2>
            <p className="mt-3 text-sm text-[#CBB58D]">
              Selecione qualquer marco da jornada para destacar os detalhes da etapa.
            </p>
          </RevealOnScroll>

          {/* Interactive Stage Switcher Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {TIMELINE_STAGES.map((stage, idx) => {
              const isSelected = activeStageIndex === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStageIndex(idx)}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'border-[#F5DFA0] bg-[#D4AF37]/20 text-[#F5DFA0] shadow-[0_0_20px_rgba(212,175,55,0.28)]'
                      : 'border-[#D4AF37]/30 bg-[#110D08] text-[#CBB58D] hover:border-[#D4AF37]/65 hover:text-[#F5DFA0]'
                  }`}
                >
                  <span className="tabular-nums text-[#E8CA74]">{stage.step}</span>
                  <span>{stage.title.split(' — ')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive 5-Stage Timeline List */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="absolute left-5 sm:left-7 top-3 bottom-3 w-[1px] bg-gradient-to-b from-[#D4AF37]/25 via-[#F5DFA0]/65 to-[#D4AF37]/25"
            />

            <div className="space-y-5">
              {TIMELINE_STAGES.map((stage, idx) => {
                const isSelected = activeStageIndex === idx;
                return (
                  <RevealOnScroll key={stage.step} delay={idx * 0.05}>
                    <div className="relative pl-14 sm:pl-20">
                      <button
                        type="button"
                        onClick={() => setActiveStageIndex(idx)}
                        aria-label={`Selecionar etapa ${stage.step}: ${stage.title}`}
                        className={`absolute left-0 sm:left-2 top-5 flex h-10 w-10 items-center justify-center rounded-full border font-display text-sm font-semibold tabular-nums transition-all duration-300 ${
                          isSelected
                            ? 'scale-110 border-[#F5DFA0] bg-gradient-to-br from-[#F5DFA0] to-[#B68425] text-[#080604] shadow-[0_0_22px_rgba(245,223,160,0.6)]'
                            : 'border-[#F5DFA0]/55 bg-[#140F09] text-[#F5DFA0] hover:border-[#F5DFA0]'
                        }`}
                      >
                        {stage.step}
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveStageIndex(idx)}
                        className={`w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 ${
                          isSelected
                            ? 'border-[#F5DFA0]/70 bg-gradient-to-br from-[#1B140C]/95 to-[#0D0A06]/95 shadow-[0_18px_48px_rgba(0,0,0,0.75),0_0_24px_rgba(212,175,55,0.14)]'
                            : 'luxury-card hover:border-[#D4AF37]/50'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-medium text-[#F5DFA0]">
                            {stage.title}
                          </h3>
                          <span className="text-xs font-medium text-[#CBB58D]">
                            {isSelected ? 'Etapa em destaque' : 'Ver detalhe'}
                          </span>
                        </div>

                        <p className="mt-1.5 text-sm sm:text-base font-medium text-[#EDE3D2]">
                          {stage.summary}
                        </p>

                        <AnimatePresence initial={false}>
                          {isSelected && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="mt-3 border-t border-[#D4AF37]/20 pt-3 text-sm leading-relaxed text-[#D8CAB3]">
                                {stage.context}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 4. QUALIFICAÇÕES, EXPERIÊNCIA E ESPECIALIDADES — FOTO 3 + 6 CARTÕES */}
      <section className="relative overflow-hidden bg-[#F6F1E7] py-16 lg:py-24 text-[#1E1710]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Bloco Editorial Superior com FOTO 3 — Identidade Profissional */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <RevealOnScroll className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#8E6718] uppercase">
                Formação, Conhecimentos e Especialidades
              </p>

              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] text-[#1A140D] [text-wrap:balance]">
                CONHECIMENTO CONSTRUÍDO COM ESTUDO, PRÁTICA E DEDICAÇÃO.
              </h2>

              <p className="mt-5 max-w-[58ch] text-base sm:text-[1.0625rem] leading-relaxed text-[#3B3022]">
                Desde os primeiros três anos voltados à formação até os cursos de aperfeiçoamento e
                14 anos de experiência empreendedora, Lucy Rocha reuniu conhecimentos práticos para
                entregar um cuidado completo às mãos, unhas e pés.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-[#C6A24B]/40 bg-[#FBF8F1] px-5 py-3 shadow-sm">
                  <p className="font-display text-2xl font-semibold text-[#8E6718]">+14 Anos</p>
                  <p className="text-xs text-[#4B3D2C]">Experiência empreendedora consolidada</p>
                </div>
                <div className="rounded-2xl border border-[#C6A24B]/40 bg-[#FBF8F1] px-5 py-3 shadow-sm">
                  <p className="font-display text-2xl font-semibold text-[#8E6718]">6 Áreas</p>
                  <p className="text-xs text-[#4B3D2C]">Cuidado estético, saúde e bem-estar</p>
                </div>
              </div>
            </RevealOnScroll>

            {/* FOTO 3 — Identidade Profissional */}
            <RevealOnScroll delay={0.08} className="lg:col-span-5">
              <div className="group relative mx-auto max-w-[380px] sm:max-w-[400px] overflow-hidden rounded-[2rem] border border-[#B89030]/45 bg-[#EAE1D0] shadow-[0_28px_65px_rgba(30,23,16,0.2)]">
                <div className="aspect-[2/3] overflow-hidden">
                  <ResilientImage
                    src="/assets/profissional/lucy_foto_03.jpg"
                    alt="Lucy Rocha — Identidade profissional em traje branco"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    containerClassName="h-full w-full"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A140D]/22 via-transparent to-[#F5DFA0]/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/40"
                />
              </div>
            </RevealOnScroll>
          </div>

          {/* 6 Cartões de Conhecimentos e Especialidades */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALTY_CARDS.map((card, idx) => (
              <RevealOnScroll key={card.title} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-2xl border border-[#C6A24B]/38 bg-[#FBF8F1] p-6 sm:p-7 shadow-[0_14px_34px_-22px_rgba(30,23,16,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9E751C]/70">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A24B]/45 bg-[#14100A] transition-transform duration-300 group-hover:scale-105">
                    {card.icon}
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-[0.01em] text-[#1A140D]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-relaxed text-[#4B3D2C]">
                    {card.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 5. MENSAGEM PROFISSIONAL */}
      <section className="relative overflow-hidden bg-[#060504] py-20 lg:py-26">
        <GoldenWaveBackdrop className="absolute inset-0 w-full h-full opacity-55" />
        <div className="relative z-10 mx-auto max-w-[940px] px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <LotusLogo className="mx-auto mb-5 w-12 h-10" />
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight gold-shimmer-text [text-wrap:balance]">
              CADA CLIENTE TEM SUA HISTÓRIA. CADA ATENDIMENTO MERECE ATENÇÃO ESPECIAL.
            </h2>

            <p className="mt-7 font-display italic text-xl sm:text-2xl lg:text-[1.75rem] leading-relaxed text-[#EDE3D2] [text-wrap:balance]">
              “Minha profissão me ensinou que a beleza está nos detalhes e que cuidar de alguém
              também é uma forma de proporcionar confiança, autoestima e bem-estar.”
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 6. ON STUDIO HAIR — ESPAÇO DE ATENDIMENTO */}
      <section className="relative bg-[#F2EBE0] py-14 lg:py-18 text-[#1E1710]">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="rounded-3xl border border-[#C6A24B]/45 bg-[#FBF8F1] p-7 sm:p-10 shadow-[0_18px_46px_-24px_rgba(30,23,16,0.22)]">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#8E6718] uppercase">
                  Espaço de Atendimento
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#1A140D]">
                  ON STUDIO HAIR
                </h2>
                <p className="mt-1 text-sm font-medium text-[#7A5915]">
                  Localizado no bairro Jardim, uma região valorizada de Santo André.
                </p>

                <div className="mt-4 flex items-start gap-2.5 text-sm sm:text-base font-medium text-[#362A1E]">
                  <MapPin className="w-5 h-5 shrink-0 text-[#9D731C] mt-0.5" />
                  <span>Alameda São Caetano, 226 — Jardim, Santo André — SP</span>
                </div>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4B3D2C]">
                  “O On Studio Hair é o espaço onde Lucy realiza seus atendimentos atualmente. Um
                  ambiente dedicado à beleza e aos cuidados pessoais, com serviços voltados
                  principalmente aos cabelos, como cortes, coloração e técnicas de iluminação, além
                  de outros serviços de beleza.”
                </p>

                <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#C6A24B]/30 bg-[#F4ECE0] px-4 py-3 text-xs sm:text-sm text-[#4B3D2C]">
                  <Sparkles className="w-4 h-4 shrink-0 text-[#8E6718] mt-0.5" />
                  <span>
                    Lucy Rocha atua como profissional independente neste endereço, realizando seus
                    atendimentos exclusivos de manicure, pedicure e cuidados das unhas.
                  </span>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col gap-3">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#8E6718] bg-[#14100A] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F5DFA0] transition-all hover:bg-[#241B10] whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contato')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#B89030]/55 bg-transparent px-5 py-2.5 text-xs sm:text-sm font-medium text-[#3B2E1E] transition-colors hover:bg-[#EDE3D2] whitespace-nowrap"
                >
                  <span>Canais de Atendimento</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <LuminousGoldLine />

      {/* 7. AGENDAMENTO FINAL */}
      <section className="relative overflow-hidden bg-[#060504] py-16 lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0A06] via-transparent to-transparent"
        />
        <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll className="luxury-card rounded-3xl p-8 sm:p-12">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium gold-shimmer-text [text-wrap:balance]">
              VAMOS CUIDAR DE VOCÊ?
            </h2>

            <p className="mt-4 mx-auto max-w-[52ch] text-base sm:text-lg leading-relaxed text-[#DFD3BF]">
              “Será um prazer receber você e fazer parte do seu momento de cuidado.”
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-luxury inline-flex min-h-[50px] items-center gap-3 rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap"
              >
                <WhatsAppGlyph className="w-5 h-5" />
                <span>AGENDAR MEU HORÁRIO</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('servicos')}
                className="btn-gold-outline inline-flex min-h-[50px] items-center gap-2 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap"
              >
                <span>Conhecer Serviços</span>
              </button>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};
