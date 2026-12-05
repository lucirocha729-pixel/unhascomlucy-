import React, { useState } from 'react';
import { Calendar, X, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { WhatsAppGlyph } from './LuxuryIcons';
import { buildWhatsAppUrl, PageId } from '../data/siteData';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
  onNavigate: (page: PageId) => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  whatsappNumber,
  onNavigate,
}) => {
  const [open, setOpen] = useState(false);

  const directUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Olá Lucy! Gostaria de saber mais sobre os horários disponíveis para atendimento.'
  );

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-[290px] sm:w-[320px] rounded-2xl border border-[#D4AF37]/40 bg-[#0C0906]/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-lg font-semibold text-[#F5DFA0]">
                  Atendimento WhatsApp
                </p>
                <p className="mt-0.5 text-xs text-[#CBB58D]">
                  Escolha como deseja iniciar seu agendamento com a Lucy.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar atalho de WhatsApp"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/25 text-[#CBB58D] hover:text-[#F5DFA0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-gold-luxury flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold"
              >
                <WhatsAppGlyph className="w-4 h-4 shrink-0" />
                <span>Chamar no WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onNavigate('agendamento');
                }}
                className="btn-gold-outline flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Montar Agendamento Guiado</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Abrir opções de agendamento pelo WhatsApp"
        className="group relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#E7F9EE]/45 bg-gradient-to-br from-[#25D366] via-[#1EBE5D] to-[#128C43] text-white shadow-[0_10px_26px_rgba(18,140,67,0.45),0_4px_12px_rgba(0,0,0,0.45)] ring-1 ring-[#D4AF37]/35 transition-shadow duration-200 hover:shadow-[0_14px_32px_rgba(37,211,102,0.52),0_0_18px_rgba(212,175,55,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5DFA0]"
      >
        <WhatsAppGlyph className="w-7 h-7 sm:w-[30px] sm:h-[30px] block shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)]" />
      </motion.button>
    </div>
  );
};
