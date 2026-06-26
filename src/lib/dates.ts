import {
  format,
  parseISO,
  differenceInDays,
  eachDayOfInterval,
  isWithinInterval,
  startOfDay,
  endOfDay,
} from "date-fns";
import { fr } from "date-fns/locale";

export const uid = (prefix = "id"): string =>
  `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now()
    .toString(36)
    .slice(-4)}`;

export const formatDate = (iso: string, pattern = "dd/MM/yyyy"): string => {
  try {
    return format(parseISO(iso), pattern, { locale: fr });
  } catch {
    return "—";
  }
};

export const formatDateTime = (iso: string): string =>
  formatDate(iso, "dd/MM/yyyy 'à' HH:mm");

export const formatRange = (startIso: string, endIso: string): string => {
  const start = parseISO(startIso);
  const end = parseISO(endIso);
  if (format(start, "yyyy-MM-dd") === format(end, "yyyy-MM-dd")) {
    return `${format(start, "dd MMM yyyy", { locale: fr })} · ${format(
      start,
      "HH:mm"
    )}–${format(end, "HH:mm")}`;
  }
  if (format(start, "yyyy-MM") === format(end, "yyyy-MM")) {
    return `${format(start, "dd", { locale: fr })}–${format(end, "dd MMM yyyy", {
      locale: fr,
    })}`;
  }
  return `${format(start, "dd MMM", { locale: fr })} – ${format(end, "dd MMM yyyy", {
    locale: fr,
  })}`;
};

export const dayKey = (iso: string): string => format(parseISO(iso), "yyyy-MM-dd");

export const daysBetween = (startIso: string, endIso: string): number =>
  Math.max(0, differenceInDays(parseISO(endIso), parseISO(startIso)));

export const spanDays = (startIso: string, endIso: string): string[] => {
  try {
    return eachDayOfInterval({
      start: startOfDay(parseISO(startIso)),
      end: endOfDay(parseISO(endIso)),
    }).map((d) => format(d, "yyyy-MM-dd"));
  } catch {
    return [];
  }
};

export const isInRange = (iso: string, startIso: string, endIso: string): boolean => {
  try {
    return isWithinInterval(parseISO(iso), {
      start: startOfDay(parseISO(startIso)),
      end: endOfDay(parseISO(endIso)),
    });
  } catch {
    return false;
  }
};

export const durationLabel = (startIso: string, endIso: string): string => {
  const days = daysBetween(startIso, endIso) + 1;
  if (days <= 1) return "1 jour";
  return `${days} jours`;
};

export const nowISO = (): string => new Date().toISOString();

// Build an ISO datetime from a date string (yyyy-MM-dd) and a time (HH:mm)
export const toISO = (date: string, time = "08:00"): string => {
  const d = new Date(`${date}T${time}:00`);
  return d.toISOString();
};

export const toDateInput = (iso: string): string =>
  format(parseISO(iso), "yyyy-MM-dd");

export const toTimeInput = (iso: string): string =>
  format(parseISO(iso), "HH:mm");

export const monthLabel = (date: Date): string =>
  format(date, "MMMM yyyy", { locale: fr });

export const weekLabel = (date: Date): string =>
  `Semaine du ${format(date, "dd MMM", { locale: fr })}`;
