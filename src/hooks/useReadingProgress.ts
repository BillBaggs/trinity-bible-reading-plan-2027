import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  BIBLE_BOOKS,
  OT_BOOKS,
  NT_BOOKS,
  TOTAL_BOOKS,
  TOTAL_CHAPTERS,
  OT_CHAPTERS,
  NT_CHAPTERS,
} from '../data/books';
import {
  READING_PLAN,
  ReadingDay,
  ReadingPassage,
  ReadingWeek,
  chapterKey,
  getDayKeys,
  getPassageKeys,
  getWeekKeys,
} from '../data/readingPlan';
import { getExpectedCompletedDaysCount, getTodayIso, parseLocalDate } from '../utils/dateUtils';

const STORAGE_KEY_V2 = 'trinity-bible-plan-2027:v2';
const STORAGE_KEY_V1 = 'trinity-bible-plan-2027:v1';

export type ThemeMode = 'light' | 'dark' | 'system';
export type TextSize = 'standard' | 'large';

export interface WeekNote {
  memoryVerse: string;
  notes: string;
}

export interface AppSettings {
  theme: ThemeMode;
  textSize: TextSize;
}

interface PersistedState {
  version: 2;
  readChapters: string[];
  weekNotes: Record<number, WeekNote>;
  dayNotes: Record<string, string>;
  activityDates: string[];
  bestStreak: number;
  settings: AppSettings;
  updatedAt: string;
}

export interface MissedDayItem {
  weekNumber: number;
  dateRange: string;
  liturgicalLabel: string | null;
  day: ReadingDay;
  readCount: number;
  totalCount: number;
}

export interface UndoState {
  message: string;
  previousChapters: Set<string>;
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  textSize: 'standard',
};

function sanitizeSettings(raw: unknown): AppSettings {
  if (!raw || typeof raw !== 'object') return DEFAULT_SETTINGS;
  const r = raw as Partial<AppSettings>;
  const theme: ThemeMode =
    r.theme === 'dark' || r.theme === 'system' || r.theme === 'light' ? r.theme : 'light';
  const textSize: TextSize = r.textSize === 'large' || r.textSize === 'standard' ? r.textSize : 'standard';
  return { theme, textSize };
}

function loadInitialState(): {
  readChapters: Set<string>;
  weekNotes: Record<number, WeekNote>;
  dayNotes: Record<string, string>;
  activityDates: string[];
  bestStreak: number;
  settings: AppSettings;
} {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<PersistedState>;
      return {
        readChapters: new Set(
          Array.isArray(parsed.readChapters)
            ? parsed.readChapters.filter((k) => typeof k === 'string')
            : []
        ),
        weekNotes: parsed.weekNotes && typeof parsed.weekNotes === 'object' ? parsed.weekNotes : {},
        dayNotes: parsed.dayNotes && typeof parsed.dayNotes === 'object' ? parsed.dayNotes : {},
        activityDates: Array.isArray(parsed.activityDates)
          ? Array.from(new Set(parsed.activityDates.filter((d) => typeof d === 'string'))).sort()
          : [],
        bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
        settings: sanitizeSettings(parsed.settings),
      };
    }
    // Backwards-compatible migration from v1
    const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      const parsed = JSON.parse(rawV1) as { readChapters?: unknown };
      const chapters = Array.isArray(parsed.readChapters)
        ? parsed.readChapters.filter((k): k is string => typeof k === 'string')
        : [];
      return {
        readChapters: new Set(chapters),
        weekNotes: {},
        dayNotes: {},
        activityDates: chapters.length > 0 ? [getTodayIso()] : [],
        bestStreak: chapters.length > 0 ? 1 : 0,
        settings: DEFAULT_SETTINGS,
      };
    }
  } catch {
    // ignore corrupted storage
  }
  return {
    readChapters: new Set(),
    weekNotes: {},
    dayNotes: {},
    activityDates: [],
    bestStreak: 0,
    settings: DEFAULT_SETTINGS,
  };
}

function isoDateAddDays(iso: string, delta: number): string {
  const dt = parseLocalDate(iso);
  dt.setDate(dt.getDate() + delta);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isWeekend(iso: string): boolean {
  const dow = parseLocalDate(iso).getDay();
  return dow === 0 || dow === 6;
}

/**
 * Computes current and longest reading streak from active calendar dates.
 * Weekends (Sat/Sun) do NOT break a streak since the plan is 5 readings/week.
 */
function computeStreaks(activityDates: string[], todayIso: string): { current: number; best: number } {
  const set = new Set(activityDates);
  if (set.size === 0) return { current: 0, best: 0 };

  const sorted = Array.from(set).sort();
  // Best streak walking from first date to last date
  let best = 0;
  let running = 0;
  let cursor = sorted[0];
  const last = sorted[sorted.length - 1];
  while (cursor <= last) {
    if (set.has(cursor)) {
      running++;
      if (running > best) best = running;
    } else if (!isWeekend(cursor)) {
      running = 0;
    }
    cursor = isoDateAddDays(cursor, 1);
  }

  // Current streak walking backward from today
  let current = 0;
  let probe = todayIso;
  // Allow today to still be unread if yesterday (or Friday on a weekend/Monday) was read
  if (!set.has(probe)) {
    probe = isoDateAddDays(probe, -1);
    while (isWeekend(probe) && !set.has(probe)) {
      probe = isoDateAddDays(probe, -1);
    }
  }
  if (!set.has(probe)) {
    return { current: 0, best };
  }
  while (probe >= sorted[0]) {
    if (set.has(probe)) {
      current++;
    } else if (!isWeekend(probe)) {
      break;
    }
    probe = isoDateAddDays(probe, -1);
  }

  return { current, best: Math.max(best, current) };
}

export function useReadingProgress(todayIso = getTodayIso()) {
  const initial = useMemo(loadInitialState, []);
  const [readChapters, setReadChapters] = useState<Set<string>>(initial.readChapters);
  const [weekNotes, setWeekNotes] = useState<Record<number, WeekNote>>(initial.weekNotes);
  const [dayNotes, setDayNotes] = useState<Record<string, string>>(initial.dayNotes);
  const [activityDates, setActivityDates] = useState<string[]>(initial.activityDates);
  const [storedBestStreak, setStoredBestStreak] = useState<number>(initial.bestStreak);
  const [settings, setSettings] = useState<AppSettings>(initial.settings);
  const [undoState, setUndoState] = useState<UndoState | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const recordActivityToday = useCallback(() => {
    const today = getTodayIso();
    setActivityDates((prev) => (prev.includes(today) ? prev : [...prev, today].sort()));
  }, []);

  // Persist v2 state automatically
  useEffect(() => {
    try {
      const payload: PersistedState = {
        version: 2,
        readChapters: Array.from(readChapters),
        weekNotes,
        dayNotes,
        activityDates,
        bestStreak: storedBestStreak,
        settings,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(payload));
    } catch {
      // storage quota or private browsing
    }
  }, [readChapters, weekNotes, dayNotes, activityDates, storedBestStreak, settings]);

  // Apply theme & text size classes to <html>
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const shouldBeDark =
        settings.theme === 'dark' || (settings.theme === 'system' && Boolean(mq?.matches));
      root.classList.toggle('dark', shouldBeDark);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', shouldBeDark ? '#0E2433' : '#125F89');
      }
    };

    applyTheme();
    if (settings.theme === 'system' && mq) {
      mq.addEventListener('change', applyTheme);
      return () => mq.removeEventListener('change', applyTheme);
    }
  }, [settings.theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('text-size-large', settings.textSize === 'large');
  }, [settings.textSize]);

  const streaks = useMemo(() => {
    const computed = computeStreaks(activityDates, todayIso);
    return {
      current: computed.current,
      best: Math.max(computed.best, storedBestStreak),
    };
  }, [activityDates, storedBestStreak, todayIso]);

  useEffect(() => {
    if (streaks.best > storedBestStreak) {
      setStoredBestStreak(streaks.best);
    }
  }, [streaks.best, storedBestStreak]);

  const pushUndo = useCallback((message: string, previousChapters: Set<string>) => {
    if (undoTimerRef.current) {
      window.clearTimeout(undoTimerRef.current);
    }
    setUndoState({ message, previousChapters: new Set(previousChapters) });
    undoTimerRef.current = window.setTimeout(() => {
      setUndoState(null);
      undoTimerRef.current = null;
    }, 4500);
  }, []);

  const dismissUndo = useCallback(() => {
    if (undoTimerRef.current) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
    setUndoState(null);
  }, []);

  const applyUndo = useCallback(() => {
    if (!undoState) return;
    setReadChapters(new Set(undoState.previousChapters));
    dismissUndo();
  }, [undoState, dismissUndo]);

  const toggleDay = useCallback(
    (day: ReadingDay) => {
      const keys = getDayKeys(day);
      setReadChapters((prev) => {
        const allRead = keys.every((k) => prev.has(k));
        const next = new Set(prev);
        if (allRead) {
          keys.forEach((k) => next.delete(k));
          pushUndo(`Unmarked day (${keys.length} ch.)`, prev);
        } else {
          keys.forEach((k) => next.add(k));
          recordActivityToday();
        }
        return next;
      });
    },
    [pushUndo, recordActivityToday]
  );

  const togglePassage = useCallback(
    (passage: ReadingPassage) => {
      const keys = getPassageKeys(passage);
      setReadChapters((prev) => {
        const allRead = keys.every((k) => prev.has(k));
        const next = new Set(prev);
        if (allRead) {
          keys.forEach((k) => next.delete(k));
        } else {
          keys.forEach((k) => next.add(k));
          recordActivityToday();
        }
        return next;
      });
    },
    [recordActivityToday]
  );

  const toggleChapter = useCallback(
    (bookId: string, chapter: number) => {
      const key = chapterKey(bookId, chapter);
      setReadChapters((prev) => {
        const next = new Set(prev);
        if (next.has(key)) {
          next.delete(key);
        } else {
          next.add(key);
          recordActivityToday();
        }
        return next;
      });
    },
    [recordActivityToday]
  );

  const setWeekAll = useCallback(
    (week: ReadingWeek, markRead: boolean) => {
      const keys = getWeekKeys(week);
      setReadChapters((prev) => {
        const next = new Set(prev);
        for (const k of keys) {
          if (markRead) next.add(k);
          else next.delete(k);
        }
        if (markRead) {
          recordActivityToday();
        } else {
          pushUndo(`Cleared Week ${week.weekNumber} (${keys.length} ch.)`, prev);
        }
        return next;
      });
    },
    [pushUndo, recordActivityToday]
  );

  const setBookAll = useCallback(
    (bookId: string, markRead: boolean) => {
      const book = BIBLE_BOOKS.find((b) => b.id === bookId);
      if (!book) return;
      setReadChapters((prev) => {
        const next = new Set(prev);
        for (let ch = 1; ch <= book.chapters; ch++) {
          const k = chapterKey(bookId, ch);
          if (markRead) next.add(k);
          else next.delete(k);
        }
        if (markRead) {
          recordActivityToday();
        } else {
          pushUndo(`Cleared ${book.name}`, prev);
        }
        return next;
      });
    },
    [pushUndo, recordActivityToday]
  );

  const setWeekNote = useCallback((weekNumber: number, patch: Partial<WeekNote>) => {
    setWeekNotes((prev) => {
      const current = prev[weekNumber] ?? { memoryVerse: '', notes: '' };
      const updated = { ...current, ...patch };
      if (!updated.memoryVerse.trim() && !updated.notes.trim()) {
        const copy = { ...prev };
        delete copy[weekNumber];
        return copy;
      }
      return { ...prev, [weekNumber]: updated };
    });
  }, []);

  const setDayNote = useCallback((dayId: string, text: string) => {
    setDayNotes((prev) => {
      if (!text.trim()) {
        const copy = { ...prev };
        delete copy[dayId];
        return copy;
      }
      return { ...prev, [dayId]: text };
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetAll = useCallback(() => {
    setReadChapters((prev) => {
      if (prev.size > 0) {
        pushUndo('Progress reset', prev);
      }
      return new Set();
    });
    setActivityDates([]);
    setStoredBestStreak(0);
  }, [pushUndo]);

  const exportJson = useCallback(() => {
    const payload: PersistedState & { app: string } = {
      app: 'Trinity Bible Reading Plan 2027',
      version: 2,
      exportedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      readChapters: Array.from(readChapters).sort(),
      weekNotes,
      dayNotes,
      activityDates,
      bestStreak: streaks.best,
      settings,
    } as PersistedState & { app: string; exportedAt: string };
    return JSON.stringify(payload, null, 2);
  }, [readChapters, weekNotes, dayNotes, activityDates, streaks.best, settings]);

  const importJson = useCallback(
    (raw: string): { ok: boolean; count?: number; notesCount?: number; error?: string } => {
      try {
        const parsed = JSON.parse(raw) as Partial<PersistedState> & { readChapters?: unknown };
        if (!parsed || !Array.isArray(parsed.readChapters)) {
          return { ok: false, error: 'Invalid backup file format.' };
        }
        const validKeys = new Set<string>();
        const bookChapterLimits = new Map(BIBLE_BOOKS.map((b) => [b.id, b.chapters]));
        for (const item of parsed.readChapters) {
          if (typeof item !== 'string') continue;
          const [bookId, chStr] = item.split(':');
          const limit = bookChapterLimits.get(bookId);
          const ch = Number(chStr);
          if (limit && Number.isInteger(ch) && ch >= 1 && ch <= limit) {
            validKeys.add(chapterKey(bookId, ch));
          }
        }
        setReadChapters((prev) => {
          pushUndo('Before backup import', prev);
          return validKeys;
        });

        let notesCount = 0;
        if (parsed.weekNotes && typeof parsed.weekNotes === 'object') {
          const cleanWeekNotes: Record<number, WeekNote> = {};
          for (const [k, v] of Object.entries(parsed.weekNotes)) {
            const wn = Number(k);
            if (Number.isInteger(wn) && wn >= 1 && wn <= 52 && v && typeof v === 'object') {
              const nv = v as Partial<WeekNote>;
              const memoryVerse = typeof nv.memoryVerse === 'string' ? nv.memoryVerse : '';
              const notes = typeof nv.notes === 'string' ? nv.notes : '';
              if (memoryVerse || notes) {
                cleanWeekNotes[wn] = { memoryVerse, notes };
                notesCount++;
              }
            }
          }
          setWeekNotes(cleanWeekNotes);
        }
        if (parsed.dayNotes && typeof parsed.dayNotes === 'object') {
          const cleanDayNotes: Record<string, string> = {};
          for (const [k, v] of Object.entries(parsed.dayNotes)) {
            if (typeof k === 'string' && typeof v === 'string' && v.trim()) {
              cleanDayNotes[k] = v;
              notesCount++;
            }
          }
          setDayNotes(cleanDayNotes);
        }
        if (Array.isArray(parsed.activityDates)) {
          setActivityDates(
            Array.from(new Set(parsed.activityDates.filter((d) => typeof d === 'string'))).sort()
          );
        }
        if (typeof parsed.bestStreak === 'number' && Number.isFinite(parsed.bestStreak)) {
          setStoredBestStreak(Math.max(0, Math.floor(parsed.bestStreak)));
        }
        if (parsed.settings) {
          setSettings(sanitizeSettings(parsed.settings));
        }

        return { ok: true, count: validKeys.size, notesCount };
      } catch {
        return { ok: false, error: 'Could not read JSON file.' };
      }
    },
    [pushUndo]
  );

  const stats = useMemo(() => {
    let totalRead = 0;
    let otChaptersRead = 0;
    let ntChaptersRead = 0;
    let booksCompleted = 0;
    let booksInProgress = 0;
    let otBooksCompleted = 0;
    let ntBooksCompleted = 0;

    const bookProgress: Record<string, { read: number; total: number; complete: boolean }> = {};

    for (const book of BIBLE_BOOKS) {
      let readCount = 0;
      for (let ch = 1; ch <= book.chapters; ch++) {
        if (readChapters.has(chapterKey(book.id, ch))) readCount++;
      }
      const complete = readCount === book.chapters;
      bookProgress[book.id] = { read: readCount, total: book.chapters, complete };
      totalRead += readCount;
      if (book.testament === 'OT') {
        otChaptersRead += readCount;
        if (complete) otBooksCompleted++;
      } else {
        ntChaptersRead += readCount;
        if (complete) ntBooksCompleted++;
      }
      if (complete) booksCompleted++;
      else if (readCount > 0) booksInProgress++;
    }

    let daysCompleted = 0;
    let weeksCompleted = 0;
    const missedDays: MissedDayItem[] = [];

    const weekStatus = READING_PLAN.map((w) => {
      const keys = getWeekKeys(w);
      const readInWeek = keys.filter((k) => readChapters.has(k)).length;
      let doneDays = 0;
      for (const d of w.days) {
        const dKeys = getDayKeys(d);
        const dRead = dKeys.filter((k) => readChapters.has(k)).length;
        const dComplete = dRead === dKeys.length;
        if (dComplete) {
          doneDays++;
        } else if (d.date < todayIso) {
          missedDays.push({
            weekNumber: w.weekNumber,
            dateRange: w.dateRange,
            liturgicalLabel: w.liturgicalLabel,
            day: d,
            readCount: dRead,
            totalCount: dKeys.length,
          });
        }
      }
      daysCompleted += doneDays;
      const complete = doneDays === w.days.length;
      if (complete) weeksCompleted++;
      return {
        weekNumber: w.weekNumber,
        readChapters: readInWeek,
        totalChapters: keys.length,
        daysDone: doneDays,
        complete,
      };
    });

    const expectedDays = getExpectedCompletedDaysCount(todayIso);
    const paceDeltaDays = daysCompleted - expectedDays;

    const gospelsDone = ['matt', 'mark', 'luke', 'john'].every((id) => bookProgress[id]?.complete);
    const lawDone = OT_BOOKS.filter((b) => b.category === 'Law').every(
      (b) => bookProgress[b.id]?.complete
    );
    const psalmsDone = Boolean(bookProgress['ps']?.complete);
    const proverbsDone = Boolean(bookProgress['prov']?.complete);
    const ntDone = ntBooksCompleted === NT_BOOKS.length;
    const otDone = otBooksCompleted === OT_BOOKS.length;

    const notesCount =
      Object.keys(weekNotes).length + Object.keys(dayNotes).length;

    return {
      totalRead,
      totalChapters: TOTAL_CHAPTERS,
      totalPercent: (totalRead / TOTAL_CHAPTERS) * 100,
      booksCompleted,
      booksInProgress,
      totalBooks: TOTAL_BOOKS,
      otChaptersRead,
      otTotalChapters: OT_CHAPTERS,
      otBooksCompleted,
      otTotalBooks: OT_BOOKS.length,
      ntChaptersRead,
      ntTotalChapters: NT_CHAPTERS,
      ntBooksCompleted,
      ntTotalBooks: NT_BOOKS.length,
      daysCompleted,
      totalDays: READING_PLAN.length * 5,
      weeksCompleted,
      totalWeeks: READING_PLAN.length,
      expectedDays,
      paceDeltaDays,
      currentStreak: streaks.current,
      bestStreak: streaks.best,
      missedDays,
      notesCount,
      bookProgress,
      weekStatus,
      milestones: [
        { id: 'first-day', label: 'First Day', achieved: daysCompleted >= 1, hint: '1 day' },
        { id: 'streak-5', label: '5-Day Streak', achieved: streaks.best >= 5, hint: '1 full wk' },
        { id: 'first-week', label: 'First Week', achieved: weeksCompleted >= 1, hint: '1 week' },
        { id: 'first-book', label: 'First Book', achieved: booksCompleted >= 1, hint: '1 book' },
        { id: 'gospels', label: 'Gospels', achieved: gospelsDone, hint: '4 books' },
        { id: 'law', label: 'Pentateuch', achieved: lawDone, hint: '5 books' },
        { id: 'proverbs', label: 'Proverbs', achieved: proverbsDone, hint: '31 ch.' },
        { id: 'psalms', label: 'Psalms', achieved: psalmsDone, hint: '150 ch.' },
        {
          id: 'quarter',
          label: '25% Read',
          achieved: totalRead >= Math.ceil(TOTAL_CHAPTERS * 0.25),
          hint: '298 ch.',
        },
        {
          id: 'half',
          label: 'Halfway',
          achieved: totalRead >= Math.ceil(TOTAL_CHAPTERS * 0.5),
          hint: '595 ch.',
        },
        { id: 'nt', label: 'New Test.', achieved: ntDone, hint: '27 books' },
        { id: 'ot', label: 'Old Test.', achieved: otDone, hint: '39 books' },
        {
          id: 'whole',
          label: 'Whole Bible',
          achieved: totalRead === TOTAL_CHAPTERS,
          hint: '1,189 ch.',
        },
      ],
    };
  }, [readChapters, streaks, weekNotes, dayNotes, todayIso]);

  return {
    readChapters,
    weekNotes,
    dayNotes,
    settings,
    stats,
    toggleDay,
    togglePassage,
    toggleChapter,
    setWeekAll,
    setBookAll,
    setWeekNote,
    setDayNote,
    updateSettings,
    resetAll,
    exportJson,
    importJson,
    undoState,
    applyUndo,
    dismissUndo,
  };
}
