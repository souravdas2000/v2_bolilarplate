import { formatISO, startOfDay, differenceInDays, parseISO } from "date-fns";

export { formatISO };

export function toStartOfDay(date: Date | string): Date {
  const d = typeof date === "string" ? parseISO(date) : date;
  return startOfDay(d);
}

export function diffInDays(from: Date | string, to: Date | string): number {
  const a = typeof from === "string" ? parseISO(from) : from;
  const b = typeof to === "string" ? parseISO(to) : to;
  return differenceInDays(b, a);
}

export function isExpired(date: Date): boolean {
  return date < new Date();
}
