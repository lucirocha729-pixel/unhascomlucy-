import React, { useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAV_ITEMS, PageId } from '../data/siteData';
import { OfficialGoldLogo } from './OfficialGoldLogo';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#060504]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Gold Edition Brand Mark */}
        <button
          type="button"
          onClick={() => handleSelect('inicio')}
          className="group flex items-center whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg px-1 py-1"
          aria-label="Ir para a página inicial Lucy Rocha — Unhas com Lucy"
        >
          <OfficialGoldLogo variant="horizontal" className="h-10 sm:h-12" />
        </button>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-4 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded ${
                  active
                    ? 'text-[#F5DFA0]'
                    : 'text-[#D6C7AF] hover:text-[#F7F2E8]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-gold-underline"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#F5DFA0] to-transparent shadow-[0_0_10px_rgba(245,223,160,0.85)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('agendamento')}
            className={`hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DFA0] ${
              currentPage === 'agendamento'
                ? 'btn-gold-luxury'
                : 'btn-gold-outline'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Agendar Horário</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/35 bg-[#120D08]/80 text-[#F5DFA0] hover:border-[#F5DFA0]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#D4AF37]/20 bg-[#080604]/95 backdrop-blur-2xl"
          >
            <nav aria-label="Navegação mobile" className="mx-auto max-w-[1280px] px-4 py-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex items-center justify-between min-h-[44px] px-4 rounded-xl text-left text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#D4AF37]/15 text-[#F5DFA0] border border-[#D4AF37]/40'
                        : 'text-[#E5DAC7] hover:bg-[#17120C]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="text-xs text-[#D4AF37]">Ativo</span>}
                  </button>
                );
              })}

              <div className="pt-2 mt-1 border-t border-[#D4AF37]/15">
                <button
                  type="button"
                  onClick={() => handleSelect('agendamento')}
                  className="btn-gold-luxury w-full min-h-[46px] rounded-full px-5 py-2.5 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Agendar Horário</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
