import React from 'react';
import { Instagram, MapPin, Heart, Lock } from 'lucide-react';
import { NAV_ITEMS, OFFICIAL_CONTACT, PageId } from '../data/siteData';
import { WhatsAppGlyph } from './LuxuryIcons';
import { OfficialGoldLogo } from './OfficialGoldLogo';
import { GoldenWaveBackdrop, LuminousGoldLine } from './Effects';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative overflow-hidden border-t border-[#D4AF37]/20 bg-[#050403] pt-14 pb-10">
      <GoldenWaveBackdrop className="absolute -top-20 left-0 w-full h-44 opacity-50" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:items-center">
          {/* Left: Official Gold Edition Brand Lockup */}
          <div className="flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              aria-label="Ir para a página inicial Lucy Rocha — Unhas com Lucy"
              className="group flex items-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg"
            >
              <OfficialGoldLogo variant="vertical" className="h-24 sm:h-28" />
            </button>
          </div>

          {/* Center: Navigation + Channels */}
          <div className="flex flex-col items-start md:items-center gap-5">
            <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-center">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-xs sm:text-sm text-[#D6C7AF] hover:text-[#F5DFA0] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onNavigate('agendamento')}
                className="text-xs sm:text-sm text-[#F5DFA0] hover:underline whitespace-nowrap"
              >
                Agendamento
              </button>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={OFFICIAL_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial @unhascomlucy"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#120E09] text-[#E8CA74] hover:border-[#F5DFA0] hover:scale-105 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={OFFICIAL_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar pelo WhatsApp (11) 94589-4996"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#120E09] text-[#E8CA74] hover:border-[#F5DFA0] hover:scale-105 transition-all"
              >
                <WhatsAppGlyph className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contato')}
                aria-label="Localização e horários"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#120E09] text-[#E8CA74] hover:border-[#F5DFA0] hover:scale-105 transition-all"
              >
                <MapPin className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Editorial Signature */}
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="font-display italic text-2xl gold-shimmer-text flex items-center gap-2">
              <span>Sua beleza, nosso cuidado.</span>
              <Heart className="w-4 h-4 text-[#D4AF37]" />
            </p>
            <p className="text-xs text-[#9E8B6B]">
              © {new Date().getFullYear()} Unhas com Lucy · Todos os direitos reservados
            </p>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#8D7B5E] hover:text-[#E8CA74] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded px-1.5 py-0.5"
            >
              <Lock className="w-3 h-3" />
              <span>Área da Profissional</span>
            </button>
          </div>
        </div>

        <LuminousGoldLine className="mt-8" />
      </div>
    </footer>
  );
};
