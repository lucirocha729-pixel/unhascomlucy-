import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

export interface BookingServiceItem {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  active: boolean;
  sortOrder: number;
}

export interface BlockedSlotItem {
  id: string;
  date: string; // YYYY-MM-DD
  fullDay: boolean;
  time: string; // HH:MM or ''
  reason: string;
}

export interface SlotLockItem {
  id: string;
  date: string;
  time: string;
  appointmentId: string;
  status: 'booked';
}

export type AppointmentStatus = 'confirmado' | 'concluido' | 'cancelado';

export interface AppointmentRecord {
  id: string;
  clientName: string;
  clientPhone: string;
  notes: string;
  date: string;
  time: string;
  primarySlotKey: string;
  slotKeys: string[];
  serviceIds: string[];
  serviceNames: string[];
  servicesTotal: number;
  withTherapy: boolean;
  therapyFee: number;
  totalPrice: number;
  totalDurationMinutes: number;
  isHomeCare: boolean;
  status: AppointmentStatus;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export const THERAPY_FEE = 25;

export const DEFAULT_BOOKING_SERVICES: BookingServiceItem[] = [
  { id: 'manicure', name: 'Manicure', price: 50, durationMinutes: 45, active: true, sortOrder: 1 },
  { id: 'pedicure', name: 'Pedicure', price: 55, durationMinutes: 45, active: true, sortOrder: 2 },
  { id: 'reflexologia', name: 'Reflexologia', price: 110, durationMinutes: 60, active: true, sortOrder: 3 },
  {
    id: 'tratamento-parafina',
    name: 'Tratamento de parafina',
    price: 55,
    durationMinutes: 30,
    active: true,
    sortOrder: 4,
  },
  { id: 'esmaltacao', name: 'Esmaltação', price: 30, durationMinutes: 30, active: true, sortOrder: 5 },
  { id: 'spa-dos-pes', name: 'SPA dos pés', price: 60, durationMinutes: 60, active: true, sortOrder: 6 },
  { id: 'cutilagem', name: 'Cutilagem', price: 30, durationMinutes: 30, active: true, sortOrder: 7 },
];

export const WORKING_TIME_SLOTS: string[] = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
];

const CLOSING_MINUTES = 18 * 60;

export function timeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function getTodayLocalStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDayOfWeekFromDateStr(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
}

export function isSundayDate(dateStr: string): boolean {
  return getDayOfWeekFromDateStr(dateStr) === 0;
}

export function isMondayDate(dateStr: string): boolean {
  return getDayOfWeekFromDateStr(dateStr) === 1;
}

export function formatDateBR(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function formatLongDateBR(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(dt);
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatSlotKey(dateStr: string, timeStr: string): string {
  return `${dateStr}_${timeStr.replace(':', '')}`;
}

export function computeRequiredSlotTimes(
  startTime: string,
  totalDurationMinutes: number
): string[] | null {
  const startMin = timeToMinutes(startTime);
  const effectiveDuration = Math.max(30, totalDurationMinutes);
  if (startMin + effectiveDuration > CLOSING_MINUTES) {
    return null;
  }
  const slotCount = Math.ceil(effectiveDuration / 30);
  const times: string[] = [];
  for (let i = 0; i < slotCount; i++) {
    const t = minutesToTime(startMin + i * 30);
    if (!WORKING_TIME_SLOTS.includes(t)) return null;
    times.push(t);
  }
  return times;
}

export function getEstimatedEndTime(startTime: string, totalDurationMinutes: number): string {
  const startMin = timeToMinutes(startTime);
  return minutesToTime(startMin + Math.max(30, totalDurationMinutes));
}

export async function fetchServicesCatalog(): Promise<BookingServiceItem[]> {
  try {
    const q = query(collection(db, 'services'), orderBy('sortOrder', 'asc'), limit(50));
    const snap = await getDocs(q);
    if (snap.empty) {
      return DEFAULT_BOOKING_SERVICES;
    }
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name ?? ''),
        price: Number(data.price ?? 0),
        durationMinutes: Number(data.durationMinutes ?? 30),
        active: Boolean(data.active ?? true),
        sortOrder: Number(data.sortOrder ?? 99),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'services');
  }
}

export async function seedDefaultServicesAdmin(): Promise<void> {
  try {
    const existing = await getDocs(query(collection(db, 'services'), limit(1)));
    if (!existing.empty) return;
    const batch = writeBatch(db);
    for (const item of DEFAULT_BOOKING_SERVICES) {
      batch.set(doc(db, 'services', item.id), {
        name: item.name,
        price: item.price,
        durationMinutes: item.durationMinutes,
        active: item.active,
        sortOrder: item.sortOrder,
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'services');
  }
}

export async function upsertServiceAdmin(service: BookingServiceItem): Promise<void> {
  try {
    const batch = writeBatch(db);
    const cleanId = service.id
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-|-$/g, '');
    const docId = cleanId || `svc-${Date.now()}`;
    batch.set(doc(db, 'services', docId), {
      name: service.name.trim(),
      price: Number(service.price),
      durationMinutes: Number(service.durationMinutes),
      active: Boolean(service.active),
      sortOrder: Number(service.sortOrder),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `services/${service.id}`);
  }
}

export async function deleteServiceAdmin(serviceId: string): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'services', serviceId));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `services/${serviceId}`);
  }
}

export async function fetchAvailabilityForRange(
  startDate: string,
  endDate: string
): Promise<{ blockedSlots: BlockedSlotItem[]; slotLocks: SlotLockItem[] }> {
  let blockedSlots: BlockedSlotItem[] = [];
  let slotLocks: SlotLockItem[] = [];

  try {
    const blockedQuery = query(
      collection(db, 'blocked_slots'),
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      limit(300)
    );
    const blockedSnap = await getDocs(blockedQuery);
    blockedSlots = blockedSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        date: String(data.date),
        fullDay: Boolean(data.fullDay),
        time: String(data.time ?? ''),
        reason: String(data.reason ?? ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'blocked_slots');
  }

  try {
    const locksQuery = query(
      collection(db, 'slot_locks'),
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      limit(500)
    );
    const locksSnap = await getDocs(locksQuery);
    slotLocks = locksSnap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        date: String(data.date),
        time: String(data.time),
        appointmentId: String(data.appointmentId),
        status: 'booked',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'slot_locks');
  }

  return { blockedSlots, slotLocks };
}

export interface CreateBookingInput {
  clientName: string;
  clientPhone: string;
  notes: string;
  date: string;
  time: string;
  services: BookingServiceItem[];
  withTherapy: boolean;
}

export class SlotConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SlotConflictError';
  }
}

export async function createAtomicBooking(input: CreateBookingInput): Promise<AppointmentRecord> {
  const { clientName, clientPhone, notes, date, time, services, withTherapy } = input;
  if (services.length === 0) {
    throw new Error('Selecione ao menos um serviço.');
  }
  if (date < getTodayLocalStr()) {
    throw new Error('Não é possível agendar em datas passadas.');
  }
  if (isSundayDate(date)) {
    throw new Error('Não há atendimento aos domingos.');
  }

  const totalDurationMinutes = services.reduce((acc, s) => acc + s.durationMinutes, 0);
  const requiredTimes = computeRequiredSlotTimes(time, totalDurationMinutes);
  if (!requiredTimes || requiredTimes.length === 0) {
    throw new SlotConflictError(
      'A duração dos serviços selecionados ultrapassa o horário de encerramento (18:00). Escolha um horário anterior.'
    );
  }

  const slotKeys = requiredTimes.map((t) => formatSlotKey(date, t));
  const primarySlotKey = slotKeys[0];

  // Check if any required slot is already blocked by Admin or locked by another booking
  try {
    const blockedSnap = await getDocs(
      query(collection(db, 'blocked_slots'), where('date', '==', date), limit(50))
    );
    for (const d of blockedSnap.docs) {
      const blk = d.data();
      if (blk.fullDay || requiredTimes.includes(String(blk.time))) {
        throw new SlotConflictError(
          'Este dia ou horário foi bloqueado na agenda. Por favor, selecione outro horário.'
        );
      }
    }

    for (const key of slotKeys) {
      const existingLock = await getDoc(doc(db, 'slot_locks', key));
      if (existingLock.exists()) {
        throw new SlotConflictError(
          'Este horário acabou de ser reservado. Por favor, escolha outro horário disponível.'
        );
      }
    }
  } catch (error) {
    if (error instanceof SlotConflictError) throw error;
    handleFirestoreError(error, OperationType.GET, 'slot_locks');
  }

  const appointmentRef = doc(collection(db, 'appointments'));
  const appointmentId = appointmentRef.id;
  const servicesTotal = services.reduce((sum, s) => sum + Number(s.price), 0);
  const therapyFee = withTherapy ? THERAPY_FEE : 0;
  const totalPrice = servicesTotal + therapyFee;
  const isHomeCare = isMondayDate(date);

  const payload = {
    clientName: clientName.trim(),
    clientPhone: clientPhone.trim(),
    notes: notes.trim(),
    date,
    time,
    primarySlotKey,
    slotKeys,
    serviceIds: services.map((s) => s.id),
    serviceNames: services.map((s) => s.name),
    servicesTotal,
    withTherapy,
    therapyFee,
    totalPrice,
    totalDurationMinutes,
    isHomeCare,
    status: 'confirmado' as AppointmentStatus,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const batch = writeBatch(db);
    batch.set(appointmentRef, payload);
    for (let i = 0; i < slotKeys.length; i++) {
      batch.set(doc(db, 'slot_locks', slotKeys[i]), {
        date,
        time: requiredTimes[i],
        appointmentId,
        status: 'booked',
        createdAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (msg.includes('already-exists') || msg.includes('permission-denied') || msg.includes('insufficient permissions')) {
      throw new SlotConflictError(
        'Não foi possível concluir porque um dos horários solicitados acabou de ficar indisponível. Escolha outro horário.'
      );
    }
    handleFirestoreError(error, OperationType.WRITE, `appointments/${appointmentId}`);
  }

  return {
    id: appointmentId,
    clientName: payload.clientName,
    clientPhone: payload.clientPhone,
    notes: payload.notes,
    date: payload.date,
    time: payload.time,
    primarySlotKey: payload.primarySlotKey,
    slotKeys: payload.slotKeys,
    serviceIds: payload.serviceIds,
    serviceNames: payload.serviceNames,
    servicesTotal: payload.servicesTotal,
    withTherapy: payload.withTherapy,
    therapyFee: payload.therapyFee,
    totalPrice: payload.totalPrice,
    totalDurationMinutes: payload.totalDurationMinutes,
    isHomeCare: payload.isHomeCare,
    status: payload.status,
  };
}

export async function fetchAppointmentsAdmin(): Promise<AppointmentRecord[]> {
  try {
    const q = query(collection(db, 'appointments'), orderBy('date', 'desc'), limit(300));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        clientName: String(data.clientName ?? ''),
        clientPhone: String(data.clientPhone ?? ''),
        notes: String(data.notes ?? ''),
        date: String(data.date ?? ''),
        time: String(data.time ?? ''),
        primarySlotKey: String(data.primarySlotKey ?? ''),
        slotKeys: Array.isArray(data.slotKeys) ? data.slotKeys.map(String) : [],
        serviceIds: Array.isArray(data.serviceIds) ? data.serviceIds.map(String) : [],
        serviceNames: Array.isArray(data.serviceNames) ? data.serviceNames.map(String) : [],
        servicesTotal: Number(data.servicesTotal ?? 0),
        withTherapy: Boolean(data.withTherapy),
        therapyFee: Number(data.therapyFee ?? 0),
        totalPrice: Number(data.totalPrice ?? 0),
        totalDurationMinutes: Number(data.totalDurationMinutes ?? 30),
        isHomeCare: Boolean(data.isHomeCare),
        status: (data.status as AppointmentStatus) || 'confirmado',
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'appointments');
  }
}

export async function updateAppointmentStatusAdmin(
  appointment: AppointmentRecord,
  newStatus: AppointmentStatus
): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'appointments', appointment.id), {
      status: newStatus,
      updatedAt: serverTimestamp(),
    });

    if (newStatus === 'cancelado') {
      for (const key of appointment.slotKeys) {
        batch.delete(doc(db, 'slot_locks', key));
      }
    } else if (appointment.status === 'cancelado' && newStatus === 'confirmado') {
      const times = computeRequiredSlotTimes(appointment.time, appointment.totalDurationMinutes);
      if (!times) {
        throw new Error('Horário incompatível com o funcionamento.');
      }
      for (let i = 0; i < times.length; i++) {
        const key = formatSlotKey(appointment.date, times[i]);
        batch.set(doc(db, 'slot_locks', key), {
          date: appointment.date,
          time: times[i],
          appointmentId: appointment.id,
          status: 'booked',
          createdAt: serverTimestamp(),
        });
      }
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `appointments/${appointment.id}`);
  }
}

export async function rescheduleAppointmentAdmin(
  appointment: AppointmentRecord,
  newDate: string,
  newTime: string,
  notes: string
): Promise<void> {
  const times = computeRequiredSlotTimes(newTime, appointment.totalDurationMinutes);
  if (!times || times.length === 0) {
    throw new Error('A duração do atendimento excede as 18:00 para esse horário.');
  }
  const newSlotKeys = times.map((t) => formatSlotKey(newDate, t));

  try {
    for (const key of newSlotKeys) {
      if (!appointment.slotKeys.includes(key)) {
        const existingLock = await getDoc(doc(db, 'slot_locks', key));
        if (existingLock.exists()) {
          throw new SlotConflictError('O novo horário selecionado já está ocupado.');
        }
      }
    }

    const batch = writeBatch(db);
    for (const oldKey of appointment.slotKeys) {
      if (!newSlotKeys.includes(oldKey)) {
        batch.delete(doc(db, 'slot_locks', oldKey));
      }
    }
    for (let i = 0; i < newSlotKeys.length; i++) {
      if (!appointment.slotKeys.includes(newSlotKeys[i])) {
        batch.set(doc(db, 'slot_locks', newSlotKeys[i]), {
          date: newDate,
          time: times[i],
          appointmentId: appointment.id,
          status: 'booked',
          createdAt: serverTimestamp(),
        });
      }
    }

    batch.update(doc(db, 'appointments', appointment.id), {
      date: newDate,
      time: newTime,
      primarySlotKey: newSlotKeys[0],
      slotKeys: newSlotKeys,
      isHomeCare: isMondayDate(newDate),
      notes: notes.trim(),
      status: appointment.status === 'cancelado' ? 'confirmado' : appointment.status,
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (error) {
    if (error instanceof SlotConflictError) throw error;
    handleFirestoreError(error, OperationType.UPDATE, `appointments/${appointment.id}`);
  }
}

export async function fetchAllBlockedSlotsAdmin(): Promise<BlockedSlotItem[]> {
  try {
    const q = query(collection(db, 'blocked_slots'), orderBy('date', 'asc'), limit(300));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        date: String(data.date),
        fullDay: Boolean(data.fullDay),
        time: String(data.time ?? ''),
        reason: String(data.reason ?? ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'blocked_slots');
  }
}

export async function createBlockedSlotAdmin(input: {
  date: string;
  fullDay: boolean;
  time: string;
  reason: string;
}): Promise<void> {
  try {
    const blockId = input.fullDay
      ? `blk_${input.date}_all`
      : `blk_${input.date}_${input.time.replace(':', '')}`;
    const batch = writeBatch(db);
    batch.set(doc(db, 'blocked_slots', blockId), {
      date: input.date,
      fullDay: input.fullDay,
      time: input.fullDay ? '' : input.time,
      reason: input.reason.trim(),
      createdAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'blocked_slots');
  }
}

export async function deleteBlockedSlotAdmin(blockId: string): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'blocked_slots', blockId));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `blocked_slots/${blockId}`);
  }
}
