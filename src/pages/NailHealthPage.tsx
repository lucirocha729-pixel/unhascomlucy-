import React, { useState } from 'react';
import { Check, ChevronRight, BookOpen } from 'lucide-react';
import {
  DAILY_CHECKLIST_ITEMS,
  NAIL_HEALTH_ARTICLES,
  PageId,
} from '../data/siteData';
import {
  GoldenWaveBackdrop,
  LuminousGoldLine,
  RevealOnScroll,
  TypewriterTitle,
} from '../components/Effects';
import { PillarGlyph, WhatsAppGlyph } from '../components/LuxuryIcons';

interface NailHealthPageProps {
  onNavigate: (page: PageId) => void;
}

export const NailHealthPage: React.FC<NailHealthPageProps> = ({ onNavigate }) => {
  const [activeArticleId, setActiveArticleId] = useState<string>(NAIL_HEALTH_ARTICLES[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const activeArticle =
    NAIL_HEALTH_ARTICLES.find((a) => a.id === activeArticleId) || NAIL_HEALTH_ARTICLES[0];

  const completedCount = DAILY_CHECKLIST_ITEMS.filter((item) => checkedItems[item]).length;

  const toggleItem = (item: string) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  return (
    <div className="relative pb-20">
      <section className="relative overflow-hidden pt-12 pb-14 lg:pt-16">
        <GoldenWaveBackdrop className="absolute -bottom-12 left-0 w-full h-48 opacity-60" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <TypewriterTitle
            plainPrefix="SAÚDE DAS"
            goldHighlight="UNHAS"
            as="h1"
            className="text-4xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-[0.03em]"
          />
          <p className="mt-4 max-w-[62ch] text-base sm:text-lg text-[#D6C7AF]">
            Conteúdos educativos para cuidar melhor das suas unhas, cutículas e pés entre um
            atendimento e outro.
          </p>
        </div>
      </section>

      <LuminousGoldLine />

      {/* Interactive Guide Explorer */}
      <section className="py-14 lg:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Article List */}
            <div className="lg:col-span-5 space-y-3">
              {NAIL_HEALTH_ARTICLES.map((article) => {
                const selected = article.id === activeArticle.id;
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setActiveArticleId(article.id)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DFA0] ${
                      selected
                        ? 'border-[#F5DFA0]/70 bg-[#171109] shadow-[0_12px_32px_rgba(212,175,55,0.14)]'
                        : 'border-[#D4AF37]/20 bg-[#0D0A07]/70 hover:border-[#D4AF37]/45'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-display text-2xl font-semibold text-[#D4AF37] tabular-nums">
                        {article.number}.
                      </span>
                      <span className="text-xs text-[#A8926E]">{article.readingNote}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl sm:text-2xl font-medium text-[#F7F2E8]">
                      {article.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#CBB58D]">
                      {article.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Article Reader */}
            <div className="lg:col-span-7">
              <article className="luxury-card rounded-3xl p-6 sm:p-9">
                <div className="flex items-center gap-3 text-xs text-[#CBB58D]">
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                  <span>Guia {activeArticle.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readingNote}</span>
                </div>

                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#F5DFA0] [text-wrap:balance]">
                  {activeArticle.title}
                </h2>

                <div className="mt-6 space-y-6">
                  {activeArticle.sections.map((section) => (
                    <div key={section.heading}>
                      <h3 className="font-display text-xl font-medium text-[#F7F2E8]">
                        {section.heading}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#DDD1BE]">
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-[#D4AF37]/25 bg-[#120D08]/80 p-5">
                  <p className="font-display text-lg font-medium text-[#F5DFA0]">
                    Boas práticas recomendadas
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeArticle.tips.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D6C7AF]"
                      >
                        <Check className="w-4 h-4 shrink-0 text-[#D4AF37] mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-xs leading-relaxed text-[#9D8A6B]">
                  Conteúdo de caráter educativo voltado ao cuidado estético preventivo. Em caso de
                  alterações persistentes nas unhas ou pele, recomenda-se avaliação médica
                  especializada.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <LuminousGoldLine />

      {/* Daily Routine Checklist */}
      <section className="py-14">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="luxury-card rounded-3xl p-6 sm:p-9">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#151009]">
                  <PillarGlyph type="lotus" className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F5DFA0]">
                    Checklist de Cuidado Diário
                  </h2>
                  <p className="text-xs sm:text-sm text-[#CBB58D]">
                    Marque os hábitos que você já pratica para manter mãos e pés saudáveis
                  </p>
                </div>
              </div>

              <span className="text-sm font-medium text-[#F5DFA0] tabular-nums">
                {completedCount} de {DAILY_CHECKLIST_ITEMS.length} hábitos
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              {DAILY_CHECKLIST_ITEMS.map((item) => {
                const done = Boolean(checkedItems[item]);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(item)}
                    className={`flex w-full min-h-[46px] items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-colors ${
                      done
                        ? 'border-[#D4AF37]/60 bg-[#D4AF37]/12 text-[#F5DFA0]'
                        : 'border-[#D4AF37]/20 bg-[#0D0A07]/70 text-[#DED2BF] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        done
                          ? 'border-[#F5DFA0] bg-[#D4AF37] text-[#120D06]'
                          : 'border-[#D4AF37]/45 bg-transparent'
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </span>
                    <span className="text-sm">{item}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => onNavigate('agendamento')}
                className="btn-gold-luxury inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap"
              >
                <WhatsAppGlyph className="w-4 h-4" />
                <span>Agendar Cuidado Profissional</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};
