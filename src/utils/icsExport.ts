import { READING_PLAN, getDayKeys } from '../data/readingPlan';
import { getEsvDayUrl } from './esv';

export interface IcsOptions {
  /** 'HH:MM' in 24h local time, or null for all-day events */
  time: string | null;
  /** Duration in minutes for timed events */
  durationMinutes?: number;
  /** Minutes before event to trigger alarm; null disables alarm */
  alarmMinutesBefore: number | null;
  /** Only include days that are not yet completely read */
  onlyUnread: boolean;
  readChapters: Set<string>;
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function foldLine(line: string): string {
  // RFC 5545 soft line folding at 75 chars (conservative for ASCII/UTF-8)
  const parts: string[] = [];
  let remaining = line;
  while (remaining.length > 73) {
    parts.push(remaining.slice(0, 73));
    remaining = ' ' + remaining.slice(73);
  }
  parts.push(remaining);
  return parts.join('\r\n');
}

function nextDayCompact(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d + 1);
  return (
    String(dt.getFullYear()) +
    String(dt.getMonth() + 1).padStart(2, '0') +
    String(dt.getDate()).padStart(2, '0')
  );
}

function formatLocalDateTime(iso: string, timeHHMM: string, addMinutes = 0): string {
  const [y, m, d] = iso.split('-').map(Number);
  const [hh, mm] = timeHHMM.split(':').map(Number);
  const dt = new Date(y, m - 1, d, hh, mm + addMinutes, 0);
  return (
    String(dt.getFullYear()) +
    String(dt.getMonth() + 1).padStart(2, '0') +
    String(dt.getDate()).padStart(2, '0') +
    'T' +
    String(dt.getHours()).padStart(2, '0') +
    String(dt.getMinutes()).padStart(2, '0') +
    '00'
  );
}

function formatUtcStamp(date: Date): string {
  return (
    String(date.getUTCFullYear()) +
    String(date.getUTCMonth() + 1).padStart(2, '0') +
    String(date.getUTCDate()).padStart(2, '0') +
    'T' +
    String(date.getUTCHours()).padStart(2, '0') +
    String(date.getUTCMinutes()).padStart(2, '0') +
    String(date.getUTCSeconds()).padStart(2, '0') +
    'Z'
  );
}

export function buildPlanIcs(options: IcsOptions): { ics: string; eventCount: number } {
  const dtStamp = formatUtcStamp(new Date());
  const duration = options.durationMinutes ?? 20;
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Trinity Cambridge Church//Bible Reading Plan 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Trinity Bible Reading Plan 2027',
    'X-WR-CALDESC:The whole Bible through the church year (Dec 28, 2026 - Dec 24, 2027)',
  ];

  let eventCount = 0;

  for (const week of READING_PLAN) {
    for (const day of week.days) {
      if (options.onlyUnread) {
        const keys = getDayKeys(day);
        if (keys.every((k) => options.readChapters.has(k))) continue;
      }

      const readingsLabel = day.passages.map((p) => p.label).join('; ');
      const esvUrl = getEsvDayUrl(day);
      const summary = `Bible Reading: ${readingsLabel}`;
      const litPart = week.liturgicalLabel ? ` (${week.liturgicalLabel})` : '';
      const desc = `Trinity Cambridge Church — Week ${week.weekNumber}${litPart}\nDay ${day.dayIndex}: ${readingsLabel}\n\nRead in ESV: ${esvUrl}`;

      const dateCompact = day.date.replace(/-/g, '');
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:trinity-2027-${day.id}@trinitycambridge.plan`);
      lines.push(`DTSTAMP:${dtStamp}`);

      if (options.time) {
        lines.push(`DTSTART:${formatLocalDateTime(day.date, options.time, 0)}`);
        lines.push(`DTEND:${formatLocalDateTime(day.date, options.time, duration)}`);
      } else {
        lines.push(`DTSTART;VALUE=DATE:${dateCompact}`);
        lines.push(`DTEND;VALUE=DATE:${nextDayCompact(day.date)}`);
      }

      lines.push(`SUMMARY:${escapeIcs(summary)}`);
      lines.push(`DESCRIPTION:${escapeIcs(desc)}`);
      lines.push(`URL:${esvUrl}`);

      if (options.alarmMinutesBefore !== null) {
        lines.push('BEGIN:VALARM');
        lines.push('ACTION:DISPLAY');
        lines.push(`DESCRIPTION:${escapeIcs(summary)}`);
        if (options.alarmMinutesBefore === 0) {
          lines.push('TRIGGER:PT0S');
        } else {
          lines.push(`TRIGGER:-PT${options.alarmMinutesBefore}M`);
        }
        lines.push('END:VALARM');
      }

      lines.push('END:VEVENT');
      eventCount++;
    }
  }

  lines.push('END:VCALENDAR');
  return {
    ics: lines.map(foldLine).join('\r\n') + '\r\n',
    eventCount,
  };
}
