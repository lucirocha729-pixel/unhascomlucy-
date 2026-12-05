import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Home,
  Lock,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, OFFICIAL_CONTACT, ServiceItem } from '../data/siteData';
import { GoldenWaveBackdrop, TypewriterTitle } from '../components/Effects';
import { LotusLogo, WhatsAppGlyph } from '../components/LuxuryIcons';
import {
  BlockedSlotItem,
  BookingServiceItem,
  computeRequiredSlotTimes,
  DEFAULT_BOOKING_SERVICES,
  fetchAvailabilityForRange,
  fetchServicesCatalog,
  formatBRL,
  formatDateBR,
  formatLongDateBR,
  formatSlotKey,
  getEstimatedEndTime,
  getTodayLocalStr,
  isMondayDate,
  isSundayDate,
  SlotLockItem,
  THERAPY_FEE,
  timeToMinutes,
  WORKING_TIME_SLOTS,
} from '../lib/bookingService';

interface BookingPageProps {
  initialServiceId?: ServiceItem['id'] | null;
  whatsappNumber: string;
}

const WEEKDAY_HEADERS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTH_NAMES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

function buildMonthGrid(year: number, monthIndex: number): (string | null)[] {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (string | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    const mm = String(monthIndex + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    cells.push(`${year}-${mm}-${dd}`);
  }
  return cells;
}

function getNextAvailableDateStr(fromDateStr: string): string {
  const [y, m, d] = fromDateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  for (let i = 0; i < 14; i++) {
    const candidate = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
      dt.getDate()
    ).padStart(2, '0')}`;
    if (!isSundayDate(candidate)) {
      return candidate;
    }
    dt.setDate(dt.getDate() + 1);
  }
  return fromDateStr;
}

function formatPhoneMask(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

const CornerFiligree: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none w-11 h-11 sm:w-12 sm:h-12 ${className}`}
  >
    <defs>
      <linearGradient id="filigreeGoldLeaf" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="45%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8A5E14" />
      </linearGradient>
    </defs>
    <path
      d="M6 56V20C6 12.268 12.268 6 20 6H56"
      stroke="url(#filigreeGoldLeaf)"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M12 44V22C12 16.477 16.477 12 22 12H44"
      stroke="url(#filigreeGoldLeaf)"
      strokeWidth="1.15"
      strokeLinecap="round"
      opacity="0.82"
    />
    <path
      d="M18 32C18 24.268 24.268 18 32 18"
      stroke="url(#filigreeGoldLeaf)"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.65"
    />
    <circle cx="16.5" cy="16.5" r="2.6" fill="url(#filigreeGoldLeaf)" />
    <circle cx="26" cy="11" r="1.2" fill="url(#filigreeGoldLeaf)" opacity="0.78" />
    <circle cx="11" cy="26" r="1.2" fill="url(#filigreeGoldLeaf)" opacity="0.78" />
  </svg>
);

const OrnamentalDivider: React.FC = () => (
  <div className="my-8 flex items-center gap-3" aria-hidden="true">
    <div className="parchment-divider flex-1" />
    <svg viewBox="0 0 36 16" fill="none" className="w-8 h-3.5 shrink-0 text-[#B8862D]">
      <path
        d="M2 8C7 8 10 3 18 8C26 13 29 8 34 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path d="M18 3L21.5 8L18 13L14.5 8L18 3Z" fill="currentColor" opacity="0.88" />
    </svg>
    <div className="parchment-divider flex-1" />
  </div>
);

export const BookingPage: React.FC<BookingPageProps> = ({
  initialServiceId,
  whatsappNumber,
}) => {
  const todayStr = useMemo(() => getTodayLocalStr(), []);
  const initialDate = useMemo(() => getNextAvailableDateStr(todayStr), [todayStr]);

  const [servicesCatalog, setServicesCatalog] =
    useState<BookingServiceItem[]>(DEFAULT_BOOKING_SERVICES);
  const [loadingServices, setLoadingServices] = useState<boolean>(true);

  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(() => {
    if (initialServiceId && DEFAULT_BOOKING_SERVICES.some((s) => s.id === initialServiceId)) {
      return [initialServiceId];
    }
    return [];
  });

  // null enforces explicit selection between Com terapia / Sem terapia before sending
  const [withTherapy, setWithTherapy] = useState<boolean | null>(null);

  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>(() => {
    const [y, m] = initialDate.split('-').map(Number);
    return { year: y, month: m - 1 };
  });
  const [selectedDate, setSelectedDate] = useState<string>(initialDate);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [durationNotice, setDurationNotice] = useState<string>('');

  const [blockedSlots, setBlockedSlots] = useState<BlockedSlotItem[]>([]);
  const [slotLocks, setSlotLocks] = useState<SlotLockItem[]>([]);
  const [loadingAvailability, setLoadingAvailability] = useState<boolean>(false);

  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [errorMsg, setErrorMsg] = useState<string>('');

  // Sync highlighted service if visitor clicked a specific service CTA
  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceIds((prev) =>
        prev.includes(initialServiceId) ? prev : [initialServiceId]
      );
    }
  }, [initialServiceId]);

  // Load services catalog from Firestore
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const items = await fetchServicesCatalog();
        if (!active) return;
        const activeItems = items.filter((s) => s.active);
        setServicesCatalog(activeItems.length > 0 ? activeItems : DEFAULT_BOOKING_SERVICES);
      } catch {
        if (active) setServicesCatalog(DEFAULT_BOOKING_SERVICES);
      } finally {
        if (active) setLoadingServices(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Load month availability (blocked_slots & anonymized slot_locks)
  const loadMonthAvailability = useCallback(async (year: number, monthIndex: number) => {
    setLoadingAvailability(true);
    const startDate = `${year}-${String(monthIndex + 1).padStart(2, '0')}-01`;
    const lastDay = new Date(year, monthIndex + 1, 0).getDate();
    const endDate = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(lastDay).padStart(
      2,
      '0'
    )}`;
    try {
      const data = await fetchAvailabilityForRange(startDate, endDate);
      setBlockedSlots(data.blockedSlots);
      setSlotLocks(data.slotLocks);
    } catch {
      // Keep UI functional even if transient fetch fails
    } finally {
      setLoadingAvailability(false);
    }
  }, []);

  useEffect(() => {
    void loadMonthAvailability(viewMonth.year, viewMonth.month);
  }, [viewMonth, loadMonthAvailability]);

  const selectedServices = useMemo(
    () => servicesCatalog.filter((s) => selectedServiceIds.includes(s.id)),
    [servicesCatalog, selectedServiceIds]
  );

  const servicesTotal = useMemo(
    () => selectedServices.reduce((sum, s) => sum + Number(s.price), 0),
    [selectedServices]
  );

  const totalDurationMinutes = useMemo(
    () =>
      selectedServices.length > 0
        ? selectedServices.reduce((sum, s) => sum + Number(s.durationMinutes), 0)
        : 30,
    [selectedServices]
  );

  const therapyFee = withTherapy === true ? THERAPY_FEE : 0;
  const totalPrice = servicesTotal + therapyFee;
  const isMondaySelected = isMondayDate(selectedDate);

  const lockedKeysSet = useMemo(() => new Set(slotLocks.map((l) => l.id)), [slotLocks]);

  const fullDayBlockedDatesSet = useMemo(() => {
    const set = new Set<string>();
    for (const b of blockedSlots) {
      if (b.fullDay) set.add(b.date);
    }
    return set;
  }, [blockedSlots]);

  const blockedTimeKeysSet = useMemo(() => {
    const set = new Set<string>();
    for (const b of blockedSlots) {
      if (!b.fullDay && b.time) {
        set.add(formatSlotKey(b.date, b.time));
      }
    }
    return set;
  }, [blockedSlots]);

  const isSlotAvailable = useCallback(
    (dateStr: string, startTime: string): boolean => {
      if (!dateStr || dateStr < todayStr || isSundayDate(dateStr)) return false;
      if (fullDayBlockedDatesSet.has(dateStr)) return false;

      if (dateStr === todayStr) {
        const now = new Date();
        const nowMinutes = now.getHours() * 60 + now.getMinutes();
        if (timeToMinutes(startTime) <= nowMinutes + 15) {
          return false;
        }
      }

      const requiredTimes = computeRequiredSlotTimes(startTime, totalDurationMinutes);
      if (!requiredTimes) return false;

      for (const t of requiredTimes) {
        const key = formatSlotKey(dateStr, t);
        if (lockedKeysSet.has(key) || blockedTimeKeysSet.has(key)) {
          return false;
        }
      }
      return true;
    },
    [todayStr, fullDayBlockedDatesSet, totalDurationMinutes, lockedKeysSet, blockedTimeKeysSet]
  );

  // Clear selected time automatically if duration/date/availability makes it invalid
  useEffect(() => {
    if (selectedTime && !isSlotAvailable(selectedDate, selectedTime)) {
      setSelectedTime('');
      setDurationNotice(
        'O horário escolhido foi liberado porque a duração total dos serviços ou disponibilidade da data foi alterada. Escolha um novo horário disponível.'
      );
    }
  }, [selectedDate, selectedTime, isSlotAvailable]);

  const toggleService = (id: string) => {
    setErrorMsg('');
    setDurationNotice('');
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const monthCells = useMemo(
    () => buildMonthGrid(viewMonth.year, viewMonth.month),
    [viewMonth]
  );

  const canGoPrevMonth = useMemo(() => {
    const [ty, tm] = todayStr.split('-').map(Number);
    return viewMonth.year > ty || (viewMonth.year === ty && viewMonth.month > tm - 1);
  }, [viewMonth, todayStr]);

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    setViewMonth((prev) =>
      prev.month === 0 ? { year: prev.year - 1, month: 11 } : { year: prev.year, month: prev.month - 1 }
    );
  };

  const handleNextMonth = () => {
    setViewMonth((prev) =>
      prev.month === 11 ? { year: prev.year + 1, month: 0 } : { year: prev.year, month: prev.month + 1 }
    );
  };

  const phoneDigits = clientPhone.replace(/\D/g, '');
  const isDateValid = Boolean(selectedDate && !isSundayDate(selectedDate) && selectedDate >= todayStr);
  const isTimeValid = Boolean(selectedTime && isSlotAvailable(selectedDate, selectedTime));
  const isFormReady =
    isDateValid &&
    isTimeValid &&
    selectedServices.length > 0 &&
    withTherapy !== null &&
    clientName.trim().length >= 2 &&
    phoneDigits.length >= 10;

  const formattedTimeRange = selectedTime
    ? `${selectedTime} às ${getEstimatedEndTime(selectedTime, totalDurationMinutes)}`
    : '';

  const formattedLongDate = formatLongDateBR(selectedDate);

  const whatsappMessage = useMemo(() => {
    const separator = '━━━━━━━━━━━━━━━━━━';
    const trimmedNotes = notes.trim();
    const therapyLine =
      withTherapy === true
        ? `Com terapia — ${formatBRL(THERAPY_FEE)}`
        : 'Sem terapia';

    const sections: string[] = [
      '✨ *UNHAS COM LUCY*\nSeu momento de cuidado começa aqui! 💛',
      separator,
      `👩 *DADOS DA CLIENTE*\n\n*Nome:* ${clientName.trim()}\n*WhatsApp:* ${clientPhone.trim()}`,
      separator,
      `📅 *DATA E HORÁRIO*\n\n*Data:* ${formattedLongDate}\n*Horário:* ${formattedTimeRange}`,
      separator,
      isMondaySelected
        ? `💅 *SERVIÇOS ESCOLHIDOS*\n\n${selectedServices.map((s) => `• ${s.name}`).join('\n')}`
        : `💅 *SERVIÇOS ESCOLHIDOS*\n\n${selectedServices
            .map((s) => `• ${s.name} — ${formatBRL(s.price)}`)
            .join('\n')}`,
      separator,
      `😂 *MOMENTO TERAPIA*\n\n${therapyLine}`,
      separator,
    ];

    if (isMondaySelected) {
      sections.push(
        `🏡 *ATENDIMENTO A DOMICÍLIO*\n\n*Data:* ${formattedLongDate}\n\n*Horário:* ${formattedTimeRange}\n\n*Serviços desejados:* ${selectedServices
          .map((s) => s.name)
          .join(', ')}\n\n💛 Os valores para atendimento domiciliar são personalizados e serão combinados diretamente com Lucy.`
      );
    } else {
      const valueLines = [
        '💰 *RESUMO DOS VALORES*',
        '',
        `*Serviços:* ${formatBRL(servicesTotal)}`,
      ];
      if (withTherapy === true) {
        valueLines.push(`*Terapia:* ${formatBRL(THERAPY_FEE)}`);
      }
      valueLines.push('');
      valueLines.push(`✨ *TOTAL: ${formatBRL(totalPrice)}*`);
      sections.push(valueLines.join('\n'));
    }

    sections.push(separator);

    if (trimmedNotes) {
      sections.push(`📝 *OBSERVAÇÕES*\n${trimmedNotes}`);
      sections.push(separator);
    }

    sections.push(
      '💛 *Obrigada por escolher Unhas com Lucy!*\n\nAguardamos você para esse momento especial de cuidado e beleza.'
    );

    return sections.join('\n\n');
  }, [
    clientName,
    clientPhone,
    formattedLongDate,
    formattedTimeRange,
    isMondaySelected,
    notes,
    selectedServices,
    servicesTotal,
    totalPrice,
    withTherapy,
  ]);

  const whatsappHref = useMemo(
    () => buildWhatsAppUrl(whatsappNumber || OFFICIAL_CONTACT.whatsappDigits, whatsappMessage),
    [whatsappMessage, whatsappNumber]
  );

  const handleSendWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setErrorMsg('');

    if (!isDateValid) {
      e.preventDefault();
      setErrorMsg('Escolha uma data disponível no calendário antes de enviar.');
      return;
    }
    if (!isTimeValid) {
      e.preventDefault();
      setErrorMsg('Escolha um horário disponível antes de enviar pelo WhatsApp.');
      return;
    }
    if (selectedServices.length === 0) {
      e.preventDefault();
      setErrorMsg('Selecione pelo menos um serviço em "Escolha seus cuidados".');
      return;
    }
    if (withTherapy === null) {
      e.preventDefault();
      setErrorMsg('Por favor, responda à pergunta sobre a terapia antes de continuar.');
      return;
    }
    if (clientName.trim().length < 2) {
      e.preventDefault();
      setErrorMsg('Por favor, informe seu nome completo.');
      return;
    }
    if (phoneDigits.length < 10) {
      e.preventDefault();
      setErrorMsg('Por favor, informe um número de WhatsApp válido com DDD.');
      return;
    }
  };

  return (
    <div className="relative pb-24">
      {/* Hidden SVG Filter for Authentic Deckled Parchment Edges */}
      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="parchmentDeckleFilter" x="-4%" y="-2%" width="108%" height="104%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.024"
              numOctaves="4"
              seed="11"
              result="paperEdgeNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="paperEdgeNoise"
              scale="5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Ambient Obsidian Header */}
      <section className="relative overflow-hidden pt-10 pb-10 lg:pt-14 lg:pb-12">
        <GoldenWaveBackdrop className="absolute -bottom-8 left-0 w-full h-44 opacity-60" />
        <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#E8CA74] uppercase">
            Convite Exclusivo de Autocuidado
          </p>
          <TypewriterTitle
            plainPrefix="AGENDAR"
            goldHighlight="SEU HORÁRIO"
            as="h1"
            className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-[0.03em]"
          />
          <p className="mt-3 mx-auto max-w-[60ch] text-sm sm:text-base text-[#D6C7AF]">
            Escolha a data, horário, seus cuidados e envie o pedido diretamente pelo WhatsApp oficial
            de Lucy Rocha.
          </p>
        </div>
      </section>

      {/* EXCLUSIVE HANDCRAFTED GOLDEN PARCHMENT SCROLL EXPERIENCE */}
      <section className="relative z-10 mx-auto max-w-[1060px] px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scaleY: 0.94, y: 18 }}
          animate={{ opacity: 1, scaleY: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'top center' }}
          className="relative"
        >
          {/* Top Golden Scroll Rod with Ornate Finials */}
          <div className="relative z-20 mx-auto flex items-center px-1 sm:px-2 -mb-2.5">
            <span className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 rounded-full border border-[#FFF1C2]/85 bg-gradient-to-br from-[#FFF4CC] via-[#D4AF37] to-[#6E4C0E] shadow-lg" />
            <div className="parchment-scroll-rod flex-1 mx-[-5px]" />
            <span className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 rounded-full border border-[#FFF1C2]/85 bg-gradient-to-br from-[#FFF4CC] via-[#D4AF37] to-[#6E4C0E] shadow-lg" />
          </div>

          {/* Handcrafted Deckled Parchment Wrapper */}
          <div className="parchment-paper-wrap relative mx-2 sm:mx-5 px-4 py-8 sm:px-10 sm:py-12 lg:px-14">
            {/* Realistic Aged Paper Layer with Deckled Edges */}
            <div aria-hidden="true" className="parchment-sheet-bg" />

            {/* Inner Gold-Leaf Hairline Frame + Corner Filigrees */}
            <div className="parchment-inner-frame relative z-10 rounded-sm bg-[#FFF9EA]/18 p-4 sm:p-8 lg:p-10">
              <CornerFiligree className="absolute top-2 left-2" />
              <CornerFiligree className="absolute top-2 right-2 rotate-90" />
              <CornerFiligree className="absolute bottom-2 right-2 rotate-180" />
              <CornerFiligree className="absolute bottom-2 left-2 -rotate-90" />

              {/* Parchment Header Seal & Operating Hours */}
              <div className="relative z-10 text-center">
                <LotusLogo className="mx-auto w-11 h-9 mb-2" />
                <p className="text-[11px] font-bold tracking-[0.24em] text-[#7B5618] uppercase">
                  Unhas com Lucy · Lucy Rocha
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#23170D]">
                  Pergaminho de Agendamento
                </h2>

                {/* Horários de Funcionamento */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 text-left">
                  <div className="rounded-xl border border-[#B8862D]/50 bg-[#FFFBF0]/75 px-4 py-3 shadow-xs">
                    <p className="text-[11px] font-bold tracking-[0.14em] text-[#7B5618] uppercase">
                      Terça-feira a Sábado
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-[#23170D]">
                      09:00 às 18:00
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#B8862D]/50 bg-[#FFFBF0]/75 px-4 py-3 shadow-xs">
                    <p className="text-[11px] font-bold tracking-[0.14em] text-[#7B5618] uppercase">
                      Segunda-feira
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#23170D]">
                      Atendimento exclusivamente a domicílio
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#B8862D]/40 bg-[#EAD5AB]/65 px-4 py-3 shadow-xs">
                    <p className="text-[11px] font-bold tracking-[0.14em] text-[#6B4E24] uppercase">
                      Domingo
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#4A3520]">
                      Não há atendimento
                    </p>
                  </div>
                </div>
              </div>

              <OrnamentalDivider />

              <div className="relative z-10 space-y-9">
                {/* 1 E 2: DATA E HORÁRIO */}
                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] text-[#7B5618] uppercase">
                    Passo 01 · Data e Horário
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#23170D]">
                    Escolha a data e o melhor horário
                  </h3>

                  <div className="mt-5 grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
                    {/* Interactive Calendar */}
                    <div className="lg:col-span-6 rounded-2xl border border-[#B8862D]/50 bg-[#FFFBF2]/82 p-4 sm:p-5 shadow-xs">
                      <div className="flex items-center justify-between mb-4">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          disabled={!canGoPrevMonth}
                          aria-label="Mês anterior"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B8862D]/50 text-[#4A3520] hover:bg-[#F3E2BE] disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="font-display text-xl font-semibold text-[#23170D]">
                          {MONTH_NAMES[viewMonth.month]} {viewMonth.year}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          aria-label="Próximo mês"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B8862D]/50 text-[#4A3520] hover:bg-[#F3E2BE]"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#7B5618] uppercase mb-2">
                        {WEEKDAY_HEADERS.map((wd) => (
                          <div key={wd} className="py-1">
                            {wd}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1.5">
                        {monthCells.map((dateStr, idx) => {
                          if (!dateStr) return <div key={`empty-${idx}`} />;
                          const dayNum = Number(dateStr.split('-')[2]);
                          const isPast = dateStr < todayStr;
                          const isSun = isSundayDate(dateStr);
                          const isMon = isMondayDate(dateStr);
                          const isBlocked = fullDayBlockedDatesSet.has(dateStr);
                          const disabled = isPast || isSun || isBlocked;
                          const active = selectedDate === dateStr;

                          return (
                            <button
                              key={dateStr}
                              type="button"
                              disabled={disabled}
                              onClick={() => {
                                setSelectedDate(dateStr);
                                setErrorMsg('');
                                setDurationNotice('');
                              }}
                              title={
                                isSun
                                  ? 'Domingo — Não há atendimento'
                                  : isBlocked
                                  ? 'Data indisponível'
                                  : isMon
                                  ? 'Segunda-feira — Atendimento a domicílio'
                                  : 'Dia disponível'
                              }
                              className={`relative flex h-10 sm:h-11 flex-col items-center justify-center rounded-lg border text-xs sm:text-sm font-semibold transition-all ${
                                active
                                  ? 'border-[#8E6319] bg-gradient-to-br from-[#F5DFA0] to-[#B68425] text-[#1A1208] shadow-sm'
                                  : disabled
                                  ? 'border-transparent bg-[#E5D3AE]/45 text-[#9B8562]/60 cursor-not-allowed line-through'
                                  : isMon
                                  ? 'border-[#B8862D]/50 bg-[#FBF0D1] text-[#3A2815] hover:border-[#8E6319]'
                                  : 'border-[#B8862D]/35 bg-white/85 text-[#23170D] hover:border-[#8E6319] hover:bg-[#FFF9EB]'
                              }`}
                            >
                              <span className="tabular-nums">{dayNum}</span>
                              {!disabled && isMon && (
                                <span
                                  aria-hidden="true"
                                  className="h-1 w-1 rounded-full bg-[#8E6319] mt-0.5"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-[#5C4123]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#B68425]" />
                          Selecionado
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full border border-[#B8862D] bg-[#FBF0D1]" />
                          Segunda (Domicílio)
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#C9B38C]/55" />
                          Indisponível / Domingo
                        </span>
                      </div>
                    </div>

                    {/* Available 30-Minute Time Slots */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#23170D]">
                          <CalendarIcon className="w-4 h-4 text-[#8E6319]" />
                          <span className="capitalize">{formattedLongDate}</span>
                        </div>
                        {loadingAvailability && (
                          <span className="text-xs text-[#7B5618]">Atualizando...</span>
                        )}
                      </div>

                      {/* Monday Home-Care Mandatory Banner */}
                      {isMondaySelected && (
                        <div className="rounded-xl border border-[#9B6D1B]/60 bg-gradient-to-r from-[#FFF6DB] to-[#F3DCAA] p-4 text-[#2C1E11] shadow-xs">
                          <div className="flex items-start gap-2.5">
                            <Home className="w-5 h-5 shrink-0 text-[#8E6319] mt-0.5" />
                            <div>
                              <p className="text-sm font-bold text-[#23170D]">
                                Segunda-feira é dia de atendimento a domicílio! 🏡
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[#4A3520]">
                                Os valores para atendimento a domicílio são personalizados. Entre
                                em contato para consultar.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {WORKING_TIME_SLOTS.map((slot) => {
                          const available = isSlotAvailable(selectedDate, slot);
                          const selected = selectedTime === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={!available}
                              onClick={() => {
                                setSelectedTime(slot);
                                setErrorMsg('');
                                setDurationNotice('');
                              }}
                              className={`flex flex-col items-center justify-center rounded-xl border py-2.5 px-2 text-xs sm:text-sm font-semibold transition-all ${
                                selected
                                  ? 'border-[#8E6319] bg-gradient-to-br from-[#F5DFA0] to-[#B68425] text-[#1A1208] shadow-sm'
                                  : available
                                  ? 'border-[#B8862D]/45 bg-[#FFFBF2]/90 text-[#23170D] hover:border-[#8E6319] hover:bg-white'
                                  : 'border-[#B8862D]/20 bg-[#E3CFA8]/45 text-[#8A7352]/65 cursor-not-allowed'
                              }`}
                            >
                              <span className="tabular-nums">{slot}</span>
                              <span className="text-[10px] font-normal opacity-80">
                                {available ? 'Livre' : 'Ocupado'}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {durationNotice && (
                        <p className="rounded-lg border border-[#B8862D]/50 bg-[#FFF6DC] px-3 py-2 text-xs text-[#6B4712]">
                          {durationNotice}
                        </p>
                      )}

                      <p className="text-[11px] text-[#5C4123] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#8E6319]" />
                        <span>
                          Horários considerando duração estimada de {totalDurationMinutes} min até
                          18:00.
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <OrnamentalDivider />

                {/* 3: ESCOLHA SEUS CUIDADOS */}
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.2em] text-[#7B5618] uppercase">
                        Passo 02 · Serviços
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#23170D]">
                        Escolha seus cuidados
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-[#5C4123]">
                      Selecione um ou mais serviços
                    </span>
                  </div>

                  {loadingServices ? (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {[1, 2, 3].map((n) => (
                        <div
                          key={n}
                          className="h-20 rounded-xl border border-[#B8862D]/30 bg-[#FFF9EB]/50 animate-pulse"
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {servicesCatalog.map((service) => {
                        const selected = selectedServiceIds.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.id)}
                            aria-pressed={selected}
                            className={`group flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
                              selected
                                ? 'border-[#9B6D1B] bg-gradient-to-br from-[#FFFDF5] to-[#F5E0B0] shadow-[0_6px_18px_rgba(142,99,25,0.2)] ring-1 ring-[#D4AF37]/60'
                                : 'border-[#B8862D]/45 bg-[#FFFBF2]/75 hover:border-[#9B6D1B]/75 hover:bg-[#FFFDF7]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="font-display text-xl font-semibold text-[#23170D] leading-tight">
                                {service.name}
                              </p>
                              <div className="mt-1 flex items-center gap-2 text-xs text-[#5C4123]">
                                <span className="font-semibold text-[#7B5618]">
                                  {formatBRL(service.price)}
                                </span>
                                <span>·</span>
                                <span>{service.durationMinutes} min</span>
                              </div>
                            </div>

                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                selected
                                  ? 'border-[#8E6319] bg-gradient-to-br from-[#F5DFA0] to-[#B68425] text-[#1A1208]'
                                  : 'border-[#8E6319]/45 bg-[#FFF9EB]'
                              }`}
                            >
                              {selected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {selectedServices.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#B8862D]/40 bg-[#FFFBF2]/75 px-4 py-2.5 text-xs sm:text-sm text-[#4A3520]">
                      <span>
                        Duração estimada:{' '}
                        <strong className="text-[#23170D]">{totalDurationMinutes} minutos</strong>
                      </span>
                      {!isMondaySelected && (
                        <span>
                          Subtotal dos cuidados:{' '}
                          <strong className="text-[#7B5618]">{formatBRL(servicesTotal)}</strong>
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <OrnamentalDivider />

                {/* 4: OPÇÃO DE TERAPIA (APENAS A PERGUNTA E AS DUAS OPÇÕES) */}
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#23170D]">
                    E aí, vamos colocar a terapia em dia? 😂💛
                  </h3>

                  <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => {
                        setWithTherapy(true);
                        setErrorMsg('');
                      }}
                      aria-pressed={withTherapy === true}
                      className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                        withTherapy === true
                          ? 'border-[#9B6D1B] bg-gradient-to-br from-[#FFFDF5] to-[#F5E0B0] shadow-[0_6px_18px_rgba(142,99,25,0.2)] ring-1 ring-[#D4AF37]/60'
                          : 'border-[#B8862D]/45 bg-[#FFFBF2]/75 hover:border-[#9B6D1B]/75'
                      }`}
                    >
                      <div>
                        <p className="font-display text-xl font-semibold text-[#23170D]">
                          Com terapia — Adicional R$ 25
                        </p>
                      </div>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          withTherapy === true
                            ? 'border-[#8E6319] bg-gradient-to-br from-[#F5DFA0] to-[#B68425] text-[#1A1208]'
                            : 'border-[#8E6319]/45 bg-[#FFF9EB]'
                        }`}
                      >
                        {withTherapy === true && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setWithTherapy(false);
                        setErrorMsg('');
                      }}
                      aria-pressed={withTherapy === false}
                      className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                        withTherapy === false
                          ? 'border-[#9B6D1B] bg-gradient-to-br from-[#FFFDF5] to-[#F5E0B0] shadow-[0_6px_18px_rgba(142,99,25,0.2)] ring-1 ring-[#D4AF37]/60'
                          : 'border-[#B8862D]/45 bg-[#FFFBF2]/75 hover:border-[#9B6D1B]/75'
                      }`}
                    >
                      <div>
                        <p className="font-display text-xl font-semibold text-[#23170D]">
                          Sem terapia — Sem custo adicional
                        </p>
                      </div>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          withTherapy === false
                            ? 'border-[#8E6319] bg-gradient-to-br from-[#F5DFA0] to-[#B68425] text-[#1A1208]'
                            : 'border-[#8E6319]/45 bg-[#FFF9EB]'
                        }`}
                      >
                        {withTherapy === false && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </span>
                    </button>
                  </div>
                </div>

                <OrnamentalDivider />

                {/* 5, 6 E 7: DADOS DA CLIENTE, RESUMO E ENVIO DIRETO PELO WHATSAPP */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
                  {/* Dados da Cliente */}
                  <div className="lg:col-span-6 space-y-4">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.2em] text-[#7B5618] uppercase">
                        Passo 03 · Seus Dados
                      </span>
                      <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#23170D]">
                        Informe seu contato
                      </h3>
                    </div>

                    <div>
                      <label
                        htmlFor="parchment-name"
                        className="block text-xs font-bold text-[#4A3520]"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="parchment-name"
                        type="text"
                        required
                        maxLength={100}
                        value={clientName}
                        onChange={(e) => {
                          setClientName(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder="Digite seu nome completo"
                        className="mt-1.5 w-full rounded-xl border border-[#B8862D]/55 bg-[#FFFDF8] px-4 py-3 text-sm text-[#23170D] placeholder:text-[#9E8560] focus:border-[#8E6319] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="parchment-phone"
                        className="block text-xs font-bold text-[#4A3520]"
                      >
                        Número de WhatsApp *
                      </label>
                      <input
                        id="parchment-phone"
                        type="tel"
                        required
                        maxLength={24}
                        value={clientPhone}
                        onChange={(e) => {
                          setClientPhone(formatPhoneMask(e.target.value));
                          setErrorMsg('');
                        }}
                        placeholder="(11) 99999-9999"
                        className="mt-1.5 w-full rounded-xl border border-[#B8862D]/55 bg-[#FFFDF8] px-4 py-3 text-sm text-[#23170D] placeholder:text-[#9E8560] focus:border-[#8E6319] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="parchment-notes"
                        className="block text-xs font-bold text-[#4A3520]"
                      >
                        Observações opcionais
                      </label>
                      <textarea
                        id="parchment-notes"
                        rows={3}
                        maxLength={400}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Ex.: Preferência de cor, sensibilidade ou referência..."
                        className="mt-1.5 w-full rounded-xl border border-[#B8862D]/55 bg-[#FFFDF8] px-4 py-3 text-sm text-[#23170D] placeholder:text-[#9E8560] focus:border-[#8E6319] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 resize-none"
                      />
                    </div>
                  </div>

                  {/* Resumo "Seu momento de cuidado" + Botão WhatsApp */}
                  <div className="lg:col-span-6">
                    <div className="rounded-2xl border-2 border-[#B8862D]/65 bg-[#FFFBF2]/92 p-5 sm:p-7 shadow-[0_14px_34px_rgba(122,84,22,0.16)]">
                      <div className="flex items-center justify-between border-b border-[#B8862D]/35 pb-3">
                        <div>
                          <p className="text-[11px] font-bold tracking-[0.2em] text-[#7B5618] uppercase">
                            Resumo do Agendamento
                          </p>
                          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#23170D]">
                            Seu momento de cuidado
                          </h3>
                        </div>
                        <Sparkles className="w-6 h-6 text-[#9B6D1B]" />
                      </div>

                      <div className="mt-4 space-y-2.5 text-sm text-[#3A2815]">
                        <div className="flex justify-between gap-2">
                          <span className="text-[#6B4E24]">Cliente:</span>
                          <span className="font-semibold text-right">
                            {clientName.trim() || 'A preencher'}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#6B4E24]">WhatsApp:</span>
                          <span className="font-semibold text-right">
                            {clientPhone.trim() || 'A preencher'}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#6B4E24]">Data escolhida:</span>
                          <span className="font-semibold text-right">
                            {formatDateBR(selectedDate)}
                            {isMondaySelected ? ' (Domicílio 🏡)' : ''}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#6B4E24]">Horário escolhido:</span>
                          <span className="font-semibold text-right">
                            {selectedTime ? formattedTimeRange : 'Escolha um horário'}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-[#B8862D]/30 pt-3.5 space-y-2 text-sm text-[#2C1E11]">
                        <p className="text-xs font-bold tracking-[0.14em] text-[#7B5618] uppercase">
                          Cuidados selecionados
                        </p>

                        {selectedServices.length === 0 ? (
                          <p className="text-xs italic text-[#7A613E]">
                            Nenhum serviço selecionado ainda.
                          </p>
                        ) : (
                          selectedServices.map((s) => (
                            <div key={s.id} className="flex justify-between">
                              <span>{s.name}</span>
                              {!isMondaySelected && (
                                <span className="font-semibold">{formatBRL(s.price)}</span>
                              )}
                            </div>
                          ))
                        )}

                        <div className="flex justify-between text-[#5C4123]">
                          <span>Momento terapia</span>
                          <span className="font-semibold text-[#7B5618]">
                            {withTherapy === null
                              ? 'Escolha uma opção'
                              : withTherapy
                              ? isMondaySelected
                                ? 'Com terapia'
                                : `Com terapia (${formatBRL(THERAPY_FEE)})`
                              : 'Sem terapia'}
                          </span>
                        </div>

                        {isMondaySelected ? (
                          <div className="mt-3 rounded-xl border border-[#B8862D]/55 bg-gradient-to-br from-[#FFF6DC] to-[#F3DCAA] p-4 text-xs sm:text-sm text-[#2C1E11] space-y-1.5">
                            <p className="font-bold text-[#23170D]">🏡 ATENDIMENTO A DOMICÍLIO</p>
                            <p>
                              <strong>Data:</strong>{' '}
                              <span className="capitalize">{formattedLongDate}</span>
                            </p>
                            <p>
                              <strong>Horário:</strong>{' '}
                              {selectedTime ? formattedTimeRange : 'A escolher'}
                            </p>
                            <p>
                              <strong>Serviços desejados:</strong>{' '}
                              {selectedServices.length > 0
                                ? selectedServices.map((s) => s.name).join(', ')
                                : 'A escolher'}
                            </p>
                            <p className="pt-1 text-xs leading-relaxed text-[#4A3520]">
                              💛 Os valores para atendimento domiciliar são personalizados e serão
                              combinados diretamente com Lucy.
                            </p>
                          </div>
                        ) : (
                          <>
                            <div className="pt-2 border-t border-[#B8862D]/30 flex justify-between text-xs text-[#5C4123]">
                              <span>Serviços</span>
                              <span className="font-semibold">{formatBRL(servicesTotal)}</span>
                            </div>
                            {withTherapy === true && (
                              <div className="flex justify-between text-xs text-[#5C4123]">
                                <span>Terapia</span>
                                <span className="font-semibold">{formatBRL(THERAPY_FEE)}</span>
                              </div>
                            )}
                            <div className="pt-2 border-t border-[#B8862D]/50 flex justify-between items-baseline">
                              <span className="font-display text-2xl font-bold text-[#23170D]">
                                TOTAL
                              </span>
                              <span className="font-display text-3xl font-bold text-[#7B5618]">
                                {formatBRL(totalPrice)}
                              </span>
                            </div>
                          </>
                        )}
                      </div>

                      {errorMsg && (
                        <div
                          role="alert"
                          className="mt-4 flex items-start gap-2 rounded-xl border border-[#A63A24]/45 bg-[#FCEAE5] p-3 text-xs font-semibold text-[#842312]"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <a
                        id="enviar-whatsapp"
                        href={isFormReady ? whatsappHref : '#enviar-whatsapp'}
                        target={isFormReady ? '_blank' : undefined}
                        rel={isFormReady ? 'noopener noreferrer' : undefined}
                        onClick={handleSendWhatsAppClick}
                        className="btn-gold-luxury mt-5 inline-flex w-full min-h-[54px] items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-center text-xs sm:text-sm font-bold tracking-[0.06em]"
                      >
                        <WhatsAppGlyph className="w-5 h-5 shrink-0" />
                        <span>ENVIAR AGENDAMENTO PELO WHATSAPP</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>

                      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#6B4E24] text-center">
                        <Lock className="w-3.5 h-3.5 shrink-0 text-[#8E6319]" />
                        <span>
                          Seu horário será combinado e confirmado diretamente com Lucy no WhatsApp.
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Golden Scroll Rod with Ornate Finials */}
          <div className="relative z-20 mx-auto flex items-center px-1 sm:px-2 -mt-2.5">
            <span className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 rounded-full border border-[#FFF1C2]/85 bg-gradient-to-br from-[#FFF4CC] via-[#D4AF37] to-[#6E4C0E] shadow-lg" />
            <div className="parchment-scroll-rod flex-1 mx-[-5px]" />
            <span className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 rounded-full border border-[#FFF1C2]/85 bg-gradient-to-br from-[#FFF4CC] via-[#D4AF37] to-[#6E4C0E] shadow-lg" />
          </div>
        </motion.div>
      </section>
    </div>
  );
};
