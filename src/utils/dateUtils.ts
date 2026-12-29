import { READING_PLAN, PLAN_START_DATE, PLAN_END_DATE, TOTAL_WEEKS } from '../data/readingPlan';

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatDayLabel(iso: string): string {
  const date = parseLocalDate(iso);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function formatShortDate(iso: string): string {
  const date = parseLocalDate(iso);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function getCurrentWeekNumber(todayIso = getTodayIso()): number {
  if (todayIso <= PLAN_START_DATE) return 1;
  if (todayIso >= PLAN_END_DATE) return TOTAL_WEEKS;

  const start = parseLocalDate(PLAN_START_DATE);
  // Church week starts Sunday Dec 27, 2026
  const churchStart = new Date(start.getFullYear(), start.getMonth(), start.getDate() - 1);
  const current = parseLocalDate(todayIso);
  const diffDays = Math.floor((current.getTime() - churchStart.getTime()) / (1000 * 60 * 60 * 24));
  const week = Math.floor(diffDays / 7) + 1;
  return Math.max(1, Math.min(TOTAL_WEEKS, week));
}

export function getExpectedCompletedDaysCount(todayIso = getTodayIso()): number {
  let count = 0;
  for (const w of READING_PLAN) {
    for (const d of w.days) {
      if (d.date < todayIso) count++;
    }
  }
  return count;
}

export function getDayStatusLabel(iso: string, todayIso = getTodayIso()): 'today' | 'past' | 'future' {
  if (iso === todayIso) return 'today';
  if (iso < todayIso) return 'past';
  return 'future';
}
