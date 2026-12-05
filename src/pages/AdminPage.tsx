import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Ban,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  Home,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Scissors,
  ShieldCheck,
  Trash2,
  XCircle,
} from 'lucide-react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { buildWhatsAppUrl, PageId } from '../data/siteData';
import {
  ADMIN_EMAIL,
  auth,
  isVerifiedAdminUser,
  signInAdminWithGoogle,
  signOutAdmin,
} from '../lib/firebase';
import {
  AppointmentRecord,
  AppointmentStatus,
  BlockedSlotItem,
  BookingServiceItem,
  createBlockedSlotAdmin,
  deleteBlockedSlotAdmin,
  deleteServiceAdmin,
  fetchAllBlockedSlotsAdmin,
  fetchAppointmentsAdmin,
  fetchAvailabilityForRange,
  fetchServicesCatalog,
  formatBRL,
  formatDateBR,
  formatSlotKey,
  getEstimatedEndTime,
  getTodayLocalStr,
  rescheduleAppointmentAdmin,
  seedDefaultServicesAdmin,
  SlotLockItem,
  updateAppointmentStatusAdmin,
  upsertServiceAdmin,
  WORKING_TIME_SLOTS,
} from '../lib/bookingService';
import { TypewriterTitle } from '../components/Effects';
import { WhatsAppGlyph } from '../components/LuxuryIcons';

interface AdminPageProps {
  onNavigate: (page: PageId) => void;
}

type AdminTab = 'agenda' | 'horarios' | 'servicos' | 'bloqueios';
type AgendaRangeMode = 'diaria' | 'semanal' | 'mensal';

function getWeekBounds(anchorDateStr: string): { start: string; end: string } {
  const [y, m, d] = anchorDateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const day = dt.getDay();
  const startDt = new Date(dt);
  startDt.setDate(dt.getDate() - day);
  const endDt = new Date(startDt);
  endDt.setDate(startDt.getDate() + 6);
  const fmt = (x: Date) =>
    `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(
      x.getDate()
    ).padStart(2, '0')}`;
  return { start: fmt(startDt), end: fmt(endDt) };
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const [authUser, setAuthUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');
  const [signingIn, setSigningIn] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('agenda');
  const [rangeMode, setRangeMode] = useState<AgendaRangeMode>('semanal');
  const [anchorDate, setAnchorDate] = useState<string>(getTodayLocalStr);
  const [statusFilter, setStatusFilter] = useState<'todos' | AppointmentStatus>('todos');

  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [services, setServices] = useState<BookingServiceItem[]>([]);
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlotItem[]>([]);
  const [daySlotLocks, setDaySlotLocks] = useState<SlotLockItem[]>([]);
  const [loadingData, setLoadingData] = useState<boolean>(false);
  const [actionFeedback, setActionFeedback] = useState<string>('');

  // Editing appointment modal/inline state
  const [editingApptId, setEditingApptId] = useState<string | null>(null);
  const [editDate, setEditDate] = useState<string>('');
  const [editTime, setEditTime] = useState<string>('');
  const [editNotes, setEditNotes] = useState<string>('');

  // New service form state
  const [newSvcName, setNewSvcName] = useState<string>('');
  const [newSvcPrice, setNewSvcPrice] = useState<string>('50');
  const [newSvcDuration, setNewSvcDuration] = useState<string>('45');

  // Inline service editing state
  const [editingSvcId, setEditingSvcId] = useState<string | null>(null);
  const [editSvcDraft, setEditSvcDraft] = useState<BookingServiceItem | null>(null);

  // New block form state
  const [blockDate, setBlockDate] = useState<string>(getTodayLocalStr);
  const [blockFullDay, setBlockFullDay] = useState<boolean>(false);
  const [blockTime, setBlockTime] = useState<string>('14:00');
  const [blockReason, setBlockReason] = useState<string>('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setAuthUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAdmin = isVerifiedAdminUser(authUser);

  const loadAllAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    try {
      await seedDefaultServicesAdmin();
      const [appts, svcs, blocks, avail] = await Promise.all([
        fetchAppointmentsAdmin(),
        fetchServicesCatalog(),
        fetchAllBlockedSlotsAdmin(),
        fetchAvailabilityForRange(anchorDate, anchorDate),
      ]);
      setAppointments(appts);
      setServices(svcs);
      setBlockedSlots(blocks);
      setDaySlotLocks(avail.slotLocks);
    } catch {
      setActionFeedback('Erro ao carregar dados da agenda.');
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin, anchorDate]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAllAdminData();
    }
  }, [authReady, isAdmin, loadAllAdminData]);

  const showToast = (msg: string) => {
    setActionFeedback(msg);
    window.setTimeout(() => setActionFeedback(''), 3500);
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      const user = await signInAdminWithGoogle();
      if (!isVerifiedAdminUser(user)) {
        setAuthError(
          `A conta ${user.email ?? ''} não possui permissão administrativa. Entre com a conta oficial ${ADMIN_EMAIL}.`
        );
      }
    } catch {
      setAuthError('Não foi possível concluir a autenticação com o Google.');
    } finally {
      setSigningIn(false);
    }
  };

  const filteredAppointments = useMemo(() => {
    const { start, end } = getWeekBounds(anchorDate);
    const monthPrefix = anchorDate.slice(0, 7);

    return appointments
      .filter((a) => {
        if (statusFilter !== 'todos' && a.status !== statusFilter) return false;
        if (rangeMode === 'diaria') return a.date === anchorDate;
        if (rangeMode === 'semanal') return a.date >= start && a.date <= end;
        return a.date.startsWith(monthPrefix);
      })
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  }, [appointments, anchorDate, rangeMode, statusFilter]);

  const handleStatusChange = async (appt: AppointmentRecord, newStatus: AppointmentStatus) => {
    try {
      await updateAppointmentStatusAdmin(appt, newStatus);
      showToast(`Agendamento de ${appt.clientName} marcado como ${newStatus}.`);
      await loadAllAdminData();
    } catch {
      showToast('Erro ao atualizar status do agendamento.');
    }
  };

  const startReschedule = (appt: AppointmentRecord) => {
    setEditingApptId(appt.id);
    setEditDate(appt.date);
    setEditTime(appt.time);
    setEditNotes(appt.notes);
  };

  const handleSaveReschedule = async (appt: AppointmentRecord) => {
    try {
      await rescheduleAppointmentAdmin(appt, editDate, editTime, editNotes);
      setEditingApptId(null);
      showToast(`Agendamento de ${appt.clientName} atualizado para ${formatDateBR(editDate)} às ${editTime}.`);
      await loadAllAdminData();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Horário indisponível para alteração.');
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSvcName.trim()) return;
    const price = Number(newSvcPrice);
    const duration = Number(newSvcDuration);
    if (Number.isNaN(price) || price < 0 || Number.isNaN(duration) || duration < 15) {
      showToast('Informe um valor válido e duração mínima de 15 minutos.');
      return;
    }

    try {
      await upsertServiceAdmin({
        id: newSvcName.trim(),
        name: newSvcName.trim(),
        price,
        durationMinutes: duration,
        active: true,
        sortOrder: services.length + 1,
      });
      setNewSvcName('');
      setNewSvcPrice('50');
      setNewSvcDuration('45');
      showToast('Serviço cadastrado com sucesso!');
      await loadAllAdminData();
    } catch {
      showToast('Não foi possível salvar o serviço.');
    }
  };

  const handleSaveEditedService = async () => {
    if (!editSvcDraft) return;
    try {
      await upsertServiceAdmin(editSvcDraft);
      setEditingSvcId(null);
      setEditSvcDraft(null);
      showToast(`Serviço "${editSvcDraft.name}" atualizado!`);
      await loadAllAdminData();
    } catch {
      showToast('Erro ao atualizar serviço.');
    }
  };

  const handleDeleteService = async (id: string) => {
    try {
      await deleteServiceAdmin(id);
      showToast('Serviço removido do catálogo.');
      await loadAllAdminData();
    } catch {
      showToast('Erro ao excluir serviço.');
    }
  };

  const handleAddBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createBlockedSlotAdmin({
        date: blockDate,
        fullDay: blockFullDay,
        time: blockTime,
        reason: blockReason || (blockFullDay ? 'Dia bloqueado pela administração' : 'Horário reservado'),
      });
      setBlockReason('');
      showToast('Bloqueio salvo na agenda!');
      await loadAllAdminData();
    } catch {
      showToast('Erro ao salvar bloqueio.');
    }
  };

  const handleRemoveBlock = async (id: string) => {
    try {
      await deleteBlockedSlotAdmin(id);
      showToast('Bloqueio removido.');
      await loadAllAdminData();
    } catch {
      showToast('Erro ao remover bloqueio.');
    }
  };

  if (!authReady) {
    return (
      <div className="py-28 text-center text-sm text-[#CBB58D]">
        Verificando acesso administrativo...
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="relative py-20 px-4">
        <div className="mx-auto max-w-[540px] luxury-card rounded-3xl p-8 sm:p-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-[#161009] text-[#F5DFA0]">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <p className="text-xs font-semibold tracking-[0.22em] text-[#E8CA74] uppercase">
            Área Protegida
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#F7F2E8]">
            Painel Administrativo · Lucy Rocha
          </h1>
          <p className="mt-3 text-sm text-[#D6C7AF] leading-relaxed">
            Acesse com sua conta Google oficial para gerenciar agendamentos, horários ocupados,
            bloqueios e valores dos serviços.
          </p>

          {authError && (
            <div className="mt-5 rounded-xl border border-[#E67E6E]/45 bg-[#2A1310] p-3.5 text-xs text-[#F5B4A8]">
              {authError}
            </div>
          )}

          <div className="mt-7 flex flex-col gap-3">
            <button
              type="button"
              disabled={signingIn}
              onClick={handleGoogleSignIn}
              className="btn-gold-luxury inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Lock className="w-4 h-4" />
              <span>{signingIn ? 'Autenticando...' : 'Entrar com Google'}</span>
            </button>

            {authUser && (
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="btn-gold-outline inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-medium"
              >
                <LogOut className="w-4 h-4" />
                <span>Sair da conta atual ({authUser.email})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="mt-2 text-xs text-[#CBB58D] hover:text-[#F5DFA0] underline-offset-4 hover:underline"
            >
              Voltar para a página inicial
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative pb-24">
      <section className="pt-10 pb-8 border-b border-[#D4AF37]/20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E8CA74] uppercase">
              Gestão Oficial · {authUser?.email}
            </p>
            <TypewriterTitle
              plainPrefix="PAINEL"
              goldHighlight="ADMINISTRATIVO"
              as="h1"
              className="mt-1 text-3xl sm:text-4xl lg:text-5xl font-medium uppercase"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadAllAdminData()}
              disabled={loadingData}
              className="btn-gold-outline inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Atualizar Agenda</span>
            </button>

            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#140F09] px-4 py-2 text-xs font-medium text-[#D6C7AF] hover:text-[#F5DFA0]"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-8">
        {actionFeedback && (
          <div className="mb-6 rounded-2xl border border-[#D4AF37]/60 bg-[#19130A] px-5 py-3 text-sm text-[#F5DFA0] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D4AF37]" />
            <span>{actionFeedback}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="luxury-card rounded-2xl p-5">
            <p className="text-xs text-[#CBB58D]">Confirmados (Total)</p>
            <p className="mt-1 font-display text-3xl font-semibold text-[#F5DFA0] tabular-nums">
              {appointments.filter((a) => a.status === 'confirmado').length}
            </p>
          </div>
          <div className="luxury-card rounded-2xl p-5">
            <p className="text-xs text-[#CBB58D]">No Período Selecionado</p>
            <p className="mt-1 font-display text-3xl font-semibold text-[#F5DFA0] tabular-nums">
              {filteredAppointments.length}
            </p>
          </div>
          <div className="luxury-card rounded-2xl p-5">
            <p className="text-xs text-[#CBB58D]">Serviços Ativos</p>
            <p className="mt-1 font-display text-3xl font-semibold text-[#F5DFA0] tabular-nums">
              {services.filter((s) => s.active).length}
            </p>
          </div>
          <div className="luxury-card rounded-2xl p-5">
            <p className="text-xs text-[#CBB58D]">Bloqueios Ativos</p>
            <p className="mt-1 font-display text-3xl font-semibold text-[#F5DFA0] tabular-nums">
              {blockedSlots.length}
            </p>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 border-b border-[#D4AF37]/20 pb-4 mb-8">
          {(
            [
              { id: 'agenda', label: 'Agendamentos & Agenda', icon: Calendar },
              { id: 'horarios', label: 'Horários Ocupados', icon: Clock },
              { id: 'servicos', label: 'Serviços e Valores', icon: Scissors },
              { id: 'bloqueios', label: 'Bloqueio de Datas e Horários', icon: Ban },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'btn-gold-luxury'
                    : 'border border-[#D4AF37]/30 bg-[#120D08] text-[#D6C7AF] hover:border-[#D4AF37]/65 hover:text-[#F5DFA0]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: AGENDA DIÁRIA / SEMANAL / MENSAL */}
        {activeTab === 'agenda' && (
          <div className="space-y-6">
            <div className="luxury-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {(['diaria', 'semanal', 'mensal'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setRangeMode(mode)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize ${
                      rangeMode === mode
                        ? 'bg-[#D4AF37] text-[#120D06]'
                        : 'border border-[#D4AF37]/25 bg-[#0A0806] text-[#CBB58D]'
                    }`}
                  >
                    Agenda {mode}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="date"
                  value={anchorDate}
                  onChange={(e) => setAnchorDate(e.target.value)}
                  className="rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3 py-2 text-xs text-[#F7F2E8]"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'todos' | AppointmentStatus)}
                  className="rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3 py-2 text-xs text-[#F7F2E8]"
                >
                  <option value="todos">Todos os status</option>
                  <option value="confirmado">Confirmados</option>
                  <option value="concluido">Concluídos</option>
                  <option value="cancelado">Cancelados</option>
                </select>
              </div>
            </div>

            {filteredAppointments.length === 0 ? (
              <div className="luxury-card rounded-3xl p-10 text-center text-sm text-[#CBB58D]">
                Nenhum agendamento encontrado para este período e filtro.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredAppointments.map((appt) => {
                  const isEditing = editingApptId === appt.id;
                  const endTime = getEstimatedEndTime(appt.time, appt.totalDurationMinutes);
                  const clientDigits = appt.clientPhone.replace(/\D/g, '');
                  const replyPhone = clientDigits.startsWith('55')
                    ? clientDigits
                    : `55${clientDigits}`;

                  return (
                    <div key={appt.id} className="luxury-card rounded-2xl p-6">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`rounded-full px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                                appt.status === 'confirmado'
                                  ? 'bg-[#D4AF37]/20 text-[#F5DFA0] border border-[#D4AF37]/50'
                                  : appt.status === 'concluido'
                                  ? 'bg-[#19A74E]/20 text-[#8AE5AB] border border-[#19A74E]/45'
                                  : 'bg-[#A63A24]/25 text-[#F4A698] border border-[#A63A24]/45'
                              }`}
                            >
                              {appt.status}
                            </span>

                            <span className="text-sm font-semibold text-[#F7F2E8]">
                              {formatDateBR(appt.date)} · {appt.time} às {endTime}
                            </span>

                            {appt.isHomeCare && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#22190D] px-2.5 py-0.5 text-[11px] text-[#F5DFA0]">
                                <Home className="w-3 h-3" /> Domicílio (Segunda)
                              </span>
                            )}
                          </div>

                          <h3 className="font-display text-2xl font-medium text-[#F5DFA0]">
                            {appt.clientName}
                          </h3>

                          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#D6C7AF]">
                            <span>WhatsApp: {appt.clientPhone}</span>
                            <a
                              href={buildWhatsAppUrl(
                                replyPhone,
                                `Olá ${appt.clientName}! Aqui é a Lucy Rocha confirmando seu horário em ${formatDateBR(
                                  appt.date
                                )} às ${appt.time}.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[#F5DFA0] hover:underline"
                            >
                              <WhatsAppGlyph className="w-3.5 h-3.5" />
                              <span>Conversar no WhatsApp</span>
                            </a>
                          </div>

                          <p className="text-xs sm:text-sm text-[#E5DAC7]">
                            Serviços: {appt.serviceNames.join(', ')}
                            {appt.withTherapy ? ` · Com terapia (+ ${formatBRL(appt.therapyFee)})` : ''}
                          </p>
                          {appt.notes && (
                            <p className="text-xs text-[#B6A17B] italic">Obs.: {appt.notes}</p>
                          )}
                        </div>

                        <div className="flex flex-col lg:items-end gap-3">
                          <div className="lg:text-right">
                            <p className="text-xs text-[#CBB58D]">Total registrado</p>
                            <p className="font-display text-2xl font-semibold text-[#F5DFA0]">
                              {formatBRL(appt.totalPrice)}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {appt.status === 'confirmado' && (
                              <button
                                type="button"
                                onClick={() => void handleStatusChange(appt, 'concluido')}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#19A74E]/50 bg-[#102617] px-3.5 py-1.5 text-xs font-semibold text-[#9CEAB8] hover:bg-[#163621]"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Concluir</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => startReschedule(appt)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#171109] px-3.5 py-1.5 text-xs font-semibold text-[#F5DFA0] hover:border-[#F5DFA0]"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Alterar</span>
                            </button>

                            {appt.status !== 'cancelado' ? (
                              <button
                                type="button"
                                onClick={() => void handleStatusChange(appt, 'cancelado')}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#A63A24]/50 bg-[#25110D] px-3.5 py-1.5 text-xs font-semibold text-[#F4A698] hover:bg-[#381812]"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Cancelar</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => void handleStatusChange(appt, 'confirmado')}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#171109] px-3.5 py-1.5 text-xs font-semibold text-[#F5DFA0]"
                              >
                                <span>Reativar</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {isEditing && (
                        <div className="mt-5 border-t border-[#D4AF37]/25 pt-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                          <div>
                            <label className="block text-xs text-[#CBB58D] mb-1">Nova Data</label>
                            <input
                              type="date"
                              value={editDate}
                              onChange={(e) => setEditDate(e.target.value)}
                              className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3 py-2 text-xs text-[#F7F2E8]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-[#CBB58D] mb-1">Novo Horário</label>
                            <select
                              value={editTime}
                              onChange={(e) => setEditTime(e.target.value)}
                              className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3 py-2 text-xs text-[#F7F2E8]"
                            >
                              {WORKING_TIME_SLOTS.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs text-[#CBB58D] mb-1">Observações</label>
                            <input
                              type="text"
                              value={editNotes}
                              onChange={(e) => setEditNotes(e.target.value)}
                              className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3 py-2 text-xs text-[#F7F2E8]"
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => void handleSaveReschedule(appt)}
                              className="btn-gold-luxury flex-1 rounded-xl px-4 py-2 text-xs font-semibold"
                            >
                              Salvar
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingApptId(null)}
                              className="rounded-xl border border-[#D4AF37]/30 px-3 py-2 text-xs text-[#CBB58D]"
                            >
                              Fechar
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: HORÁRIOS OCUPADOS DO DIA */}
        {activeTab === 'horarios' && (
          <div className="luxury-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F5DFA0]">
                  Mapa de Horários Ocupados
                </h2>
                <p className="text-xs text-[#CBB58D]">
                  Visualize todos os intervalos de 30 minutos para a data escolhida
                </p>
              </div>
              <input
                type="date"
                value={anchorDate}
                onChange={(e) => setAnchorDate(e.target.value)}
                className="rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-4 py-2 text-sm text-[#F7F2E8]"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {WORKING_TIME_SLOTS.map((slot) => {
                const slotKey = formatSlotKey(anchorDate, slot);
                const lock = daySlotLocks.find((l) => l.id === slotKey);
                const appt = lock ? appointments.find((a) => a.id === lock.appointmentId) : null;
                const isBlocked = blockedSlots.some(
                  (b) => b.date === anchorDate && (b.fullDay || b.time === slot)
                );

                return (
                  <div
                    key={slot}
                    className={`rounded-2xl border p-3.5 ${
                      appt
                        ? 'border-[#D4AF37]/65 bg-[#1D150B]'
                        : isBlocked
                        ? 'border-[#A63A24]/50 bg-[#25110D]'
                        : 'border-[#D4AF37]/20 bg-[#0A0806]'
                    }`}
                  >
                    <p className="font-display text-xl font-semibold text-[#F5DFA0]">{slot}</p>
                    <p className="mt-1 text-xs font-medium text-[#D6C7AF] truncate">
                      {appt ? appt.clientName : isBlocked ? 'Bloqueado' : 'Disponível'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: SERVIÇOS, VALORES E DURAÇÃO */}
        {activeTab === 'servicos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-3">
              {services.map((svc) => {
                const editing = editingSvcId === svc.id && editSvcDraft;
                return (
                  <div key={svc.id} className="luxury-card rounded-2xl p-5">
                    {editing ? (
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                        <div>
                          <label className="block text-xs text-[#CBB58D] mb-1">Nome</label>
                          <input
                            type="text"
                            value={editSvcDraft.name}
                            onChange={(e) =>
                              setEditSvcDraft({ ...editSvcDraft, name: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3 py-2 text-xs text-[#F7F2E8]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[#CBB58D] mb-1">Valor (R$)</label>
                          <input
                            type="number"
                            min={0}
                            step="1"
                            value={editSvcDraft.price}
                            onChange={(e) =>
                              setEditSvcDraft({ ...editSvcDraft, price: Number(e.target.value) })
                            }
                            className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3 py-2 text-xs text-[#F7F2E8]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[#CBB58D] mb-1">Duração (min)</label>
                          <input
                            type="number"
                            min={15}
                            max={360}
                            step="15"
                            value={editSvcDraft.durationMinutes}
                            onChange={(e) =>
                              setEditSvcDraft({
                                ...editSvcDraft,
                                durationMinutes: Number(e.target.value),
                              })
                            }
                            className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3 py-2 text-xs text-[#F7F2E8]"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => void handleSaveEditedService()}
                            className="btn-gold-luxury flex-1 rounded-xl px-3 py-2 text-xs font-semibold"
                          >
                            Salvar
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSvcId(null);
                              setEditSvcDraft(null);
                            }}
                            className="rounded-xl border border-[#D4AF37]/30 px-3 py-2 text-xs text-[#CBB58D]"
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <h3 className="font-display text-2xl font-medium text-[#F5DFA0]">
                            {svc.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#D6C7AF]">
                            {formatBRL(svc.price)} · Duração: {svc.durationMinutes} min ·{' '}
                            {svc.active ? 'Ativo' : 'Oculto'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              void upsertServiceAdmin({ ...svc, active: !svc.active }).then(() =>
                                loadAllAdminData()
                              )
                            }
                            className="rounded-full border border-[#D4AF37]/30 px-3 py-1.5 text-xs text-[#CBB58D] hover:text-[#F5DFA0]"
                          >
                            {svc.active ? 'Pausar' : 'Ativar'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSvcId(svc.id);
                              setEditSvcDraft({ ...svc });
                            }}
                            className="rounded-full border border-[#D4AF37]/40 px-3 py-1.5 text-xs font-semibold text-[#F5DFA0]"
                          >
                            Editar Valor / Duração
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteService(svc.id)}
                            aria-label={`Excluir ${svc.name}`}
                            className="rounded-full border border-[#A63A24]/45 p-2 text-[#F4A698] hover:bg-[#25110D]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Cadastrar Novo Serviço */}
            <form onSubmit={handleAddService} className="lg:col-span-4 luxury-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#F5DFA0]">
                <Plus className="w-5 h-5" />
                <h2 className="font-display text-2xl font-medium">Novo Serviço</h2>
              </div>
              <div>
                <label className="block text-xs text-[#CBB58D] mb-1">Nome do serviço</label>
                <input
                  type="text"
                  required
                  value={newSvcName}
                  onChange={(e) => setNewSvcName(e.target.value)}
                  placeholder="Ex.: Hidratação das mãos"
                  className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3.5 py-2.5 text-sm text-[#F7F2E8]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#CBB58D] mb-1">Valor (R$)</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={newSvcPrice}
                    onChange={(e) => setNewSvcPrice(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3.5 py-2.5 text-sm text-[#F7F2E8]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#CBB58D] mb-1">Duração (min)</label>
                  <input
                    type="number"
                    required
                    min={15}
                    max={360}
                    step={15}
                    value={newSvcDuration}
                    onChange={(e) => setNewSvcDuration(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3.5 py-2.5 text-sm text-[#F7F2E8]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="btn-gold-luxury w-full rounded-full py-2.5 text-sm font-semibold"
              >
                Cadastrar Serviço
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: BLOQUEIOS DE DATAS E HORÁRIOS */}
        {activeTab === 'bloqueios' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form onSubmit={handleAddBlock} className="lg:col-span-5 luxury-card rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-2xl font-medium text-[#F5DFA0]">
                Bloquear Data ou Horário
              </h2>
              <div>
                <label className="block text-xs text-[#CBB58D] mb-1">Data</label>
                <input
                  type="date"
                  required
                  value={blockDate}
                  onChange={(e) => setBlockDate(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3.5 py-2.5 text-sm text-[#F7F2E8]"
                />
              </div>

              <label className="flex items-center gap-2.5 text-sm text-[#E5DAC7] cursor-pointer">
                <input
                  type="checkbox"
                  checked={blockFullDay}
                  onChange={(e) => setBlockFullDay(e.target.checked)}
                  className="rounded border-[#D4AF37]"
                />
                <span>Bloquear o dia inteiro</span>
              </label>

              {!blockFullDay && (
                <div>
                  <label className="block text-xs text-[#CBB58D] mb-1">Horário específico</label>
                  <select
                    value={blockTime}
                    onChange={(e) => setBlockTime(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3.5 py-2.5 text-sm text-[#F7F2E8]"
                  >
                    {WORKING_TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs text-[#CBB58D] mb-1">Motivo (opcional)</label>
                <input
                  type="text"
                  value={blockReason}
                  onChange={(e) => setBlockReason(e.target.value)}
                  placeholder="Ex.: Compromisso externo, Feriado..."
                  className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#080604] px-3.5 py-2.5 text-sm text-[#F7F2E8]"
                />
              </div>

              <button
                type="submit"
                className="btn-gold-luxury w-full rounded-full py-2.5 text-sm font-semibold"
              >
                Confirmar Bloqueio
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {blockedSlots.length === 0 ? (
                <div className="luxury-card rounded-3xl p-8 text-center text-sm text-[#CBB58D]">
                  Nenhum bloqueio ativo cadastrado.
                </div>
              ) : (
                blockedSlots.map((blk) => (
                  <div
                    key={blk.id}
                    className="luxury-card rounded-2xl p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display text-xl font-medium text-[#F5DFA0]">
                        {formatDateBR(blk.date)} ·{' '}
                        {blk.fullDay ? 'Dia Inteiro' : `Horário ${blk.time}`}
                      </p>
                      <p className="text-xs text-[#CBB58D]">{blk.reason || 'Bloqueado'}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleRemoveBlock(blk.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#A63A24]/45 px-3.5 py-1.5 text-xs font-semibold text-[#F4A698] hover:bg-[#25110D]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Desbloquear</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
