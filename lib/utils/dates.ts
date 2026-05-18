import { DEMO_TODAY } from "@/lib/data/seed";

export function today(): Date {
  return new Date(DEMO_TODAY + "T12:00:00");
}

export function parseDate(iso: string): Date {
  return new Date(iso + "T12:00:00");
}

export function daysBetween(aIso: string, bIso: string): number {
  const a = parseDate(aIso).getTime();
  const b = parseDate(bIso).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function daysFromToday(iso: string): number {
  return daysBetween(DEMO_TODAY, iso);
}

export function daysAgo(iso: string): number {
  return daysBetween(iso, DEMO_TODAY);
}

export function relativeDate(iso: string): string {
  const diff = daysFromToday(iso);
  if (diff === 0) return "today";
  if (diff === 1) return "tomorrow";
  if (diff === -1) return "yesterday";
  if (diff > 0 && diff < 14) return `in ${diff} days`;
  if (diff < 0 && diff > -30) return `${Math.abs(diff)} days ago`;
  if (diff < 0) {
    const months = Math.round(Math.abs(diff) / 30);
    return `${months} mo ago`;
  }
  const months = Math.round(diff / 30);
  return `in ${months} mo`;
}

export function shortDate(iso: string): string {
  const d = parseDate(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function shortDateWithYear(iso: string): string {
  const d = parseDate(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function isOverdue(iso: string): boolean {
  return daysFromToday(iso) < 0;
}

export function isUpcoming(iso: string, withinDays = 7): boolean {
  const d = daysFromToday(iso);
  return d >= 0 && d <= withinDays;
}

export function isStale(lastUpdateIso: string, days = 14): boolean {
  return daysAgo(lastUpdateIso) > days;
}
