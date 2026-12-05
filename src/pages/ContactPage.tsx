import React, { useState } from 'react';
import { Clock, Instagram, MapPin, Check, Send, Settings2, ExternalLink } from 'lucide-react';
import { buildWhatsAppUrl, OFFICIAL_CONTACT, PageId } from '../data/siteData';
import {
  GoldenWaveBackdrop,
  LuminousGoldLine,
  RevealOnScroll,
  TypewriterTitle,
} from '../components/Effects';
import { WhatsAppGlyph } from '../components/LuxuryIcons';

interface ContactPageProps {
  whatsappNumber: string;
  onUpdateWhatsappNumber: (value: string) => void;
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  whatsappNumber,
  onUpdateWhatsappNumber,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('Dúvida sobre serviços');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [sentFeedback, setSentFeedback] = useState(false);

  const composedMessage = `Olá Lucy! Meu nome é ${name.trim() || 'Visitante'}.\nAssunto: ${subject}\n\n${message.trim()}`;
  const whatsappLink = buildWhatsAppUrl(whatsappNumber, composedMessage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorMsg('Por favor, preencha seu nome e sua mensagem antes de enviar.');
      return;
    }
    setErrorMsg('');
    setSentFeedback(true);
  };

  return (
    <div className="relative pb-20">
      <section className="relative overflow-hidden pt-12 pb-14 lg:pt-16">
        <GoldenWaveBackdrop className="absolute -bottom-12 left-0 w-full h-48 opacity-60" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <TypewriterTitle
            plainPrefix="FALE"
            goldHighlight="CONOSCO"
            as="h1"
            className="text-4xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-[0.03em]"
          />
          <p className="mt-4 max-w-[60ch] text-base sm:text-lg text-[#D6C7AF]">
            Será um prazer atender você. Escolha o canal de sua preferência ou prepare uma
            mensagem direta para o WhatsApp.
          </p>
        </div>
      </section>

      <LuminousGoldLine />

      <section className="py-14 lg:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Channels & Prepared Commercial Slots */}
            <div className="lg:col-span-5 space-y-5">
              <RevealOnScroll>
                <div className="luxury-card rounded-2xl p-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#151009] text-[#F5DFA0]">
                      <WhatsAppGlyph className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-medium text-[#F5DFA0]">
                        WhatsApp Oficial
                      </h2>
                      <p className="text-xs text-[#CBB58D]">
                        {OFFICIAL_CONTACT.whatsappDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="config-whatsapp"
                      className="flex items-center gap-1.5 text-xs text-[#B8A27C]"
                    >
                      <Settings2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Configurar número de destino (DDI + DDD + Número):</span>
                    </label>
                    <input
                      id="config-whatsapp"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => onUpdateWhatsappNumber(e.target.value)}
                      placeholder="Ex.: 5511945894996"
                      className="mt-2 w-full rounded-xl border border-[#D4AF37]/30 bg-[#080604] px-3.5 py-2.5 text-sm text-[#F7F2E8] placeholder:text-[#7E6E54] focus:border-[#F5DFA0] focus:outline-none"
                    />
                  </div>

                  <div className="mt-4">
                    <a
                      href={OFFICIAL_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-luxury inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                    >
                      <WhatsAppGlyph className="w-4 h-4" />
                      <span>Fale comigo pelo WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={0.06}>
                <div className="luxury-card rounded-2xl p-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#151009] text-[#E8CA74]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#F5DFA0]">
                        Local de Atendimento
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#CBB58D]">
                        Espaço preparado para inserir o endereço oficial do estúdio ou região de
                        atendimento.
                      </p>
                    </div>
                  </div>

                  <div className="h-[1px] bg-[#D4AF37]/15" />

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#151009] text-[#E8CA74]">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#F5DFA0]">
                        Horários de Funcionamento
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#CBB58D]">
                        Atendimento mediante agendamento prévio. Espaço preparado para informar os
                        dias e horários oficiais.
                      </p>
                    </div>
                  </div>

                  <div className="h-[1px] bg-[#D4AF37]/15" />

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#151009] text-[#E8CA74]">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-medium text-[#F5DFA0]">
                        Redes Sociais
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#CBB58D]">
                        Perfil oficial: <strong className="text-[#F5DFA0]">{OFFICIAL_CONTACT.instagramHandle}</strong>
                      </p>
                      <a
                        href={OFFICIAL_CONTACT.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold-outline mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                      >
                        <Instagram className="w-4 h-4" />
                        <span>Conheça meu Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            </div>

            {/* Right Column: Interactive Message Composer */}
            <div className="lg:col-span-7">
              <RevealOnScroll delay={0.1}>
                <form onSubmit={handleSubmit} className="luxury-card rounded-3xl p-6 sm:p-9">
                  <h2 className="font-display text-3xl font-medium text-[#F5DFA0]">
                    Enviar Mensagem Direta
                  </h2>
                  <p className="mt-1.5 text-sm text-[#CBB58D]">
                    Escreva sua dúvida ou solicitação para iniciar a conversa já organizada no
                    WhatsApp.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#E8CA74]">
                        Seu nome
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setSentFeedback(false);
                        }}
                        placeholder="Como você gostaria de ser chamada?"
                        className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#080604] px-4 py-3 text-sm text-[#F7F2E8] placeholder:text-[#7E6E54] focus:border-[#F5DFA0] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-medium text-[#E8CA74]">
                        Assunto
                      </label>
                      <select
                        id="contact-subject"
                        value={subject}
                        onChange={(e) => {
                          setSubject(e.target.value);
                          setSentFeedback(false);
                        }}
                        className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#080604] px-4 py-3 text-sm text-[#F7F2E8] focus:border-[#F5DFA0] focus:outline-none"
                      >
                        <option value="Dúvida sobre serviços">Dúvida sobre serviços</option>
                        <option value="Consulta de disponibilidade">Consulta de disponibilidade</option>
                        <option value="Cuidados personalizados">Cuidados personalizados</option>
                        <option value="Outro assunto">Outro assunto</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-[#E8CA74]">
                        Mensagem
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setSentFeedback(false);
                        }}
                        placeholder="Conte como podemos ajudar você..."
                        className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#080604] px-4 py-3 text-sm text-[#F7F2E8] placeholder:text-[#7E6E54] focus:border-[#F5DFA0] focus:outline-none resize-none"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <p role="alert" className="mt-3 text-xs font-medium text-[#F5A88D]">
                      {errorMsg}
                    </p>
                  )}

                  {sentFeedback && (
                    <div className="mt-5 rounded-2xl border border-[#D4AF37]/45 bg-[#16110A] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-sm text-[#F5DFA0]">
                        <Check className="w-5 h-5 shrink-0 text-[#D4AF37]" />
                        <span>Mensagem pronta! Clique para abrir no WhatsApp.</span>
                      </div>
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold-luxury inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap"
                      >
                        <WhatsAppGlyph className="w-4 h-4" />
                        <span>Abrir WhatsApp</span>
                      </a>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('agendamento')}
                      className="text-xs sm:text-sm text-[#CBB58D] hover:text-[#F5DFA0] underline-offset-4 hover:underline"
                    >
                      Prefere escolher serviços e período? Ir para Agendamento
                    </button>

                    <button
                      type="submit"
                      className="btn-gold-luxury inline-flex min-h-[46px] items-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" />
                      <span>Preparar Mensagem</span>
                    </button>
                  </div>
                </form>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
