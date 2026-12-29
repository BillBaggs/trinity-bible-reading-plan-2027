import React, { useState, useEffect } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  BookOpen,
  ExternalLink,
  NotebookPen,
  CheckCheck,
  RotateCcw,
} from 'lucide-react';
import {
  ReadingDay,
  ReadingPassage,
  ReadingWeek,
  chapterKey,
  getDayKeys,
  getPassageKeys,
  getWeekKeys,
} from '../data/readingPlan';
import { WeekNote } from '../hooks/useReadingProgress';
import { BOOK_MAP } from '../data/books';
import { formatDayLabel, getDayStatusLabel, getTodayIso } from '../utils/dateUtils';
import { getEsvChapterUrl, getEsvDayUrl, getEsvPassageUrl } from '../utils/esv';

interface WeekCardProps {
  week: ReadingWeek;
  readChapters: Set<string>;
  weekNote?: WeekNote;
  dayNotes: Record<string, string>;
  onToggleDay: (day: ReadingDay) => void;
  onTogglePassage: (passage: ReadingPassage) => void;
  onToggleChapter: (bookId: string, chapter: number) => void;
  onSetWeekAll: (week: ReadingWeek, markRead: boolean) => void;
  onSetWeekNote: (weekNumber: number, patch: Partial<WeekNote>) => void;
  onSetDayNote: (dayId: string, text: string) => void;
  onOpenBook?: (bookId: string) => void;
  onPrevWeek?: () => void;
  onNextWeek?: () => void;
  onOpenPicker?: () => void;
  canPrev?: boolean;
  canNext?: boolean;
  highlightDayId?: string | null;
  todayIso?: string;
}

const WeekCardInner: React.FC<WeekCardProps> = ({
  week,
  readChapters,
  weekNote,
  dayNotes,
  onToggleDay,
  onTogglePassage,
  onToggleChapter,
  onSetWeekAll,
  onSetWeekNote,
  onSetDayNote,
  onOpenBook,
  onPrevWeek,
  onNextWeek,
  onOpenPicker,
  canPrev = true,
  canNext = true,
  highlightDayId = null,
  todayIso = getTodayIso(),
}) => {
  const [expandedDayId, setExpandedDayId] = useState<string | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);

  // If jumped to a specific day from Search/Catch-Up, expand it briefly
  useEffect(() => {
    if (highlightDayId && week.days.some((d) => d.id === highlightDayId)) {
      setExpandedDayId(highlightDayId);
    }
  }, [highlightDayId, week.days]);

  const weekKeys = getWeekKeys(week);
  const weekReadCount = weekKeys.filter((k) => readChapters.has(k)).length;
  const weekTotalCount = weekKeys.length;
  const weekPct = weekTotalCount > 0 ? Math.round((weekReadCount / weekTotalCount) * 100) : 0;
  const daysDone = week.days.filter((d) => getDayKeys(d).every((k) => readChapters.has(k))).length;
  const weekComplete = daysDone === week.days.length;
  const hasWeekNote = Boolean(weekNote?.memoryVerse?.trim() || weekNote?.notes?.trim());

  return (
    <article
      className="bg-card rounded-2xl shadow-[0_2px_16px_rgba(18,95,137,0.08)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)] border border-line overflow-hidden"
      aria-label={`Week ${week.weekNumber}, ${week.dateRange}`}
    >
      {/* Unified PDF-faithful week header bar with built-in prev/next/picker */}
      <header className="bg-week-header border-l-[5px] border-l-trinity-blue px-1.5 py-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onPrevWeek}
            disabled={!canPrev || !onPrevWeek}
            aria-label="Previous week"
            className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-accent-text hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-25 active:scale-95 transition-all"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={onOpenPicker}
            aria-label={`Week ${week.weekNumber} of 52, tap to jump to another week`}
            className="flex-1 min-w-0 px-1 py-0.5 rounded-lg hover:bg-black/[0.04] dark:hover:bg-white/[0.06] active:scale-[0.99] transition-all text-left"
          >
            <div className="flex items-baseline justify-between gap-2 flex-wrap">
              <div className="flex items-baseline gap-2 min-w-0">
                <h2 className="text-[17.5px] font-black tracking-tight text-accent-text leading-none whitespace-nowrap">
                  Week {week.weekNumber}
                </h2>
                <span className="text-[12px] font-semibold text-ink-soft tabular-nums whitespace-nowrap">
                  {week.dateRange}
                </span>
              </div>
              {week.liturgicalLabel && (
                <span className="font-serif-italic text-[12.5px] font-medium text-accent-text leading-tight truncate">
                  {week.liturgicalLabel}
                </span>
              )}
            </div>

            <div className="mt-1.5 flex items-center gap-2">
              <div
                className="flex-1 h-1.5 rounded-full bg-white/80 dark:bg-black/30 overflow-hidden"
                role="progressbar"
                aria-valuenow={weekPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Week ${week.weekNumber} completion`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ease-out ${
                    weekComplete ? 'bg-trinity-gold' : 'bg-trinity-blue dark:bg-[#3898c9]'
                  }`}
                  style={{ width: `${weekPct}%` }}
                />
              </div>
              <span className="text-[10.5px] font-bold tracking-wide text-ink-soft tabular-nums whitespace-nowrap">
                {weekComplete ? (
                  <span className="text-gold-text flex items-center gap-0.5">
                    <Check className="w-3 h-3 stroke-[3]" /> Done
                  </span>
                ) : (
                  `${daysDone}/5 · ${weekReadCount}/${weekTotalCount} ch.`
                )}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onNextWeek}
            disabled={!canNext || !onNextWeek}
            aria-label="Next week"
            className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-accent-text hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-25 active:scale-95 transition-all"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </header>

      {/* 5 Daily Readings */}
      <ul className="divide-y divide-line">
        {week.days.map((day) => {
          const dayKeys = getDayKeys(day);
          const dayReadCount = dayKeys.filter((k) => readChapters.has(k)).length;
          const allRead = dayReadCount === dayKeys.length && dayKeys.length > 0;
          const someRead = dayReadCount > 0 && !allRead;
          const status = getDayStatusLabel(day.date, todayIso);
          const isToday = status === 'today';
          const isHighlighted = highlightDayId === day.id;
          const isExpanded = expandedDayId === day.id;
          const hasDayNote = Boolean(dayNotes[day.id]?.trim());

          return (
            <li
              key={day.id}
              className={`transition-colors duration-200 relative ${
                allRead
                  ? 'bg-row-done'
                  : isToday
                    ? 'bg-row-today'
                    : 'bg-card'
              } ${isHighlighted ? 'ring-2 ring-inset ring-trinity-gold' : ''}`}
            >
              {/* Left accent indicator when today or completed */}
              {(allRead || isToday) && (
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1 ${
                    allRead ? 'bg-trinity-blue dark:bg-[#3898c9]' : 'bg-trinity-gold'
                  }`}
                />
              )}

              <div className="flex items-start gap-0.5 px-1.5 py-1.5 sm:px-2.5">
                {/* Daily Checkbox — compact outer box with comfortable touch target */}
                <button
                  type="button"
                  onClick={() => onToggleDay(day)}
                  role="checkbox"
                  aria-checked={allRead ? true : someRead ? 'mixed' : false}
                  aria-label={`${allRead ? 'Unmark' : 'Mark'} all readings for ${formatDayLabel(day.date)} as read`}
                  className="shrink-0 w-10 h-10 flex items-center justify-center rounded-xl active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-trinity-blue"
                >
                  <span
                    className={`w-[22px] h-[22px] rounded-[5px] border-2 flex items-center justify-center transition-all duration-200 ${
                      allRead
                        ? 'bg-chip-done border-chip-done text-white shadow-xs animate-check-pop'
                        : someRead
                          ? 'bg-gold-wash border-trinity-gold-dark text-gold-text'
                          : 'bg-chip-bg border-[#8B959F] dark:border-[#536c82] hover:border-trinity-blue'
                    }`}
                  >
                    {allRead && <Check className="w-3.5 h-3.5 stroke-[3.2]" />}
                    {someRead && <Minus className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                </button>

                {/* Day Content */}
                <div className="flex-1 min-w-0 pt-0.5 pr-1">
                  {/* Date & Actions Line */}
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                      <span
                        className={`text-[10.5px] font-bold uppercase tracking-wider tabular-nums ${
                          allRead
                            ? 'text-accent-text'
                            : isToday
                              ? 'text-gold-text'
                              : 'text-ink-muted'
                        }`}
                      >
                        Day {day.dayIndex} · {formatDayLabel(day.date)}
                      </span>
                      {isToday && (
                        <span className="inline-flex items-center px-1.5 py-[1px] rounded text-[9px] font-extrabold uppercase tracking-wider bg-trinity-gold text-[#1A1D21]">
                          Today
                        </span>
                      )}
                      {hasDayNote && (
                        <span
                          title="Has a day note"
                          className="w-1.5 h-1.5 rounded-full bg-trinity-gold shrink-0"
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {/* One-tap ESV link for the full day */}
                      <a
                        href={getEsvDayUrl(day)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Read Day ${day.dayIndex} in ESV`}
                        title="Open in ESV.org"
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide text-accent-text bg-blue-wash hover:opacity-80 active:scale-95 transition-all"
                      >
                        ESV
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>

                      {/* Expand chapters & day note */}
                      <button
                        type="button"
                        onClick={() => setExpandedDayId(isExpanded ? null : day.id)}
                        aria-expanded={isExpanded}
                        aria-label={`Details and chapters for Day ${day.dayIndex}`}
                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 -mr-1 rounded-full text-[11px] font-semibold text-ink-soft hover:bg-black/5 dark:hover:bg-white/10 active:bg-black/10 transition-colors"
                      >
                        <span className="tabular-nums">
                          {dayReadCount}/{dayKeys.length}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Clickable Book / Chapter Sections */}
                  <div className="flex flex-wrap gap-1.5">
                    {day.passages.map((passage) => {
                      const pKeys = getPassageKeys(passage);
                      const pRead = pKeys.filter((k) => readChapters.has(k)).length;
                      const pAllRead = pRead === pKeys.length;
                      const pPartial = pRead > 0 && !pAllRead;

                      return (
                        <button
                          key={passage.id}
                          type="button"
                          onClick={() => onTogglePassage(passage)}
                          role="checkbox"
                          aria-checked={pAllRead ? true : pPartial ? 'mixed' : false}
                          aria-label={`${passage.label} (${pRead} of ${pKeys.length} chapters read)`}
                          className={`group inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg text-[13px] font-semibold leading-none border transition-all duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-trinity-blue ${
                            pAllRead
                              ? 'bg-chip-done border-chip-done text-white shadow-[0_1px_4px_rgba(18,95,137,0.28)]'
                              : pPartial
                                ? 'bg-gold-wash border-trinity-gold text-gold-text'
                                : 'bg-chip-bg border-line-strong text-ink hover:border-trinity-blue/60 hover:bg-blue-wash/40'
                          }`}
                        >
                          {pAllRead && (
                            <Check className="w-3.5 h-3.5 text-trinity-gold stroke-[3] shrink-0 animate-check-pop" />
                          )}
                          <span>{passage.label}</span>
                          {pPartial && (
                            <span className="ml-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-trinity-gold/35 text-gold-text tabular-nums">
                              {pRead}/{pKeys.length}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Expanded Drawer: ESV links, individual chapters, and day note */}
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-line space-y-3 animate-fade-in">
                      {day.passages.map((passage) => {
                        const book = BOOK_MAP[passage.bookId];
                        return (
                          <div key={passage.id}>
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <span className="text-[11px] font-bold uppercase tracking-wide text-ink-muted">
                                {book?.name ?? passage.label}
                              </span>
                              <div className="flex items-center gap-2.5">
                                <a
                                  href={getEsvPassageUrl(passage)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-bold text-accent-text hover:underline"
                                >
                                  Read ESV <ExternalLink className="w-3 h-3" />
                                </a>
                                {onOpenBook && book && (
                                  <button
                                    type="button"
                                    onClick={() => onOpenBook(book.id)}
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-soft hover:text-accent-text"
                                  >
                                    <BookOpen className="w-3 h-3" /> Book
                                  </button>
                                )}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {passage.chapters.map((ch) => {
                                const isChRead = readChapters.has(chapterKey(passage.bookId, ch));
                                return (
                                  <div key={ch} className="inline-flex items-stretch">
                                    <button
                                      type="button"
                                      onClick={() => onToggleChapter(passage.bookId, ch)}
                                      aria-pressed={isChRead}
                                      aria-label={`${book?.name ?? passage.bookId} chapter ${ch}`}
                                      className={`min-w-[38px] h-9 px-2 rounded-l-md text-[13px] font-bold tabular-nums border transition-all active:scale-95 ${
                                        isChRead
                                          ? 'bg-chip-done border-chip-done text-white'
                                          : 'bg-chip-bg border-line-strong text-ink hover:border-trinity-blue'
                                      }`}
                                    >
                                      {ch}
                                    </button>
                                    <a
                                      href={getEsvChapterUrl(passage.bookId, ch)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Read ${book?.name ?? passage.bookId} ${ch} in ESV`}
                                      title={`Open ${book?.name ?? passage.bookId} ${ch} on esv.org`}
                                      className="w-6 h-9 flex items-center justify-center rounded-r-md border border-l-0 border-line-strong bg-card-subtle text-ink-muted hover:text-accent-text transition-colors"
                                    >
                                      <ExternalLink className="w-2.5 h-2.5" />
                                    </a>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}

                      {/* Per-day reflection note */}
                      <div className="pt-2 border-t border-line/70">
                        <label
                          htmlFor={`note-${day.id}`}
                          className="text-[10.5px] font-bold uppercase tracking-wide text-ink-muted mb-1 block"
                        >
                          Quick note for Day {day.dayIndex}
                        </label>
                        <textarea
                          id={`note-${day.id}`}
                          rows={2}
                          value={dayNotes[day.id] ?? ''}
                          onChange={(e) => onSetDayNote(day.id, e.target.value)}
                          placeholder="Takeaway, question, or prayer from today’s reading…"
                          className="w-full rounded-lg bg-card-subtle border border-line px-2.5 py-2 text-[12.5px] text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-trinity-blue resize-y"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Collapsible Weekly Notes & Memory Verse */}
      <div className="border-t border-line bg-card-subtle">
        <button
          type="button"
          onClick={() => setNotesOpen((v) => !v)}
          aria-expanded={notesOpen}
          className="w-full px-3.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors"
        >
          <span className="inline-flex items-center gap-2 text-[12px] font-bold text-ink-soft">
            <NotebookPen className="w-3.5 h-3.5 text-accent-text" />
            <span>Notes &amp; Memory Verse</span>
            {hasWeekNote && (
              <span className="px-1.5 py-0.5 rounded-full bg-trinity-gold/30 text-gold-text text-[9.5px] font-extrabold uppercase tracking-wide">
                Saved
              </span>
            )}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-ink-muted transition-transform duration-200 ${
              notesOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {notesOpen && (
          <div className="px-4 pb-3.5 space-y-2.5 animate-fade-in">
            <div>
              <label
                htmlFor={`mem-${week.weekNumber}`}
                className="block text-[10.5px] font-bold uppercase tracking-wide text-ink-muted mb-1"
              >
                Verse to Memorize (Week {week.weekNumber})
              </label>
              <input
                id={`mem-${week.weekNumber}`}
                type="text"
                value={weekNote?.memoryVerse ?? ''}
                onChange={(e) => onSetWeekNote(week.weekNumber, { memoryVerse: e.target.value })}
                placeholder="e.g., Psalm 119:18 — Open my eyes, that I may behold…"
                className="w-full h-9 rounded-lg bg-card border border-line px-2.5 text-[12.5px] text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-trinity-blue"
              />
            </div>
            <div>
              <label
                htmlFor={`wknotes-${week.weekNumber}`}
                className="block text-[10.5px] font-bold uppercase tracking-wide text-ink-muted mb-1"
              >
                Weekly Reflection &amp; Study Notes
              </label>
              <textarea
                id={`wknotes-${week.weekNumber}`}
                rows={3}
                value={weekNote?.notes ?? ''}
                onChange={(e) => onSetWeekNote(week.weekNumber, { notes: e.target.value })}
                placeholder="Themes, cross-references, or reflections from this week…"
                className="w-full rounded-lg bg-card border border-line px-2.5 py-2 text-[12.5px] text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-trinity-blue resize-y"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer: compact catch-up note + Mark Week / Clear Week quick action */}
      <footer className="bg-card-subtle px-3.5 py-2 border-t border-line flex items-center justify-between gap-2">
        <p className="font-serif-italic text-[11.5px] text-ink-muted truncate">
          2 catch-up days built in weekly
        </p>

        <button
          type="button"
          onClick={() => onSetWeekAll(week, !weekComplete)}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all active:scale-95 whitespace-nowrap ${
            weekComplete
              ? 'border-line-strong text-ink-soft hover:bg-card'
              : 'border-trinity-blue/35 bg-blue-wash text-accent-text hover:opacity-85'
          }`}
        >
          {weekComplete ? (
            <>
              <RotateCcw className="w-3 h-3" /> Clear week
            </>
          ) : (
            <>
              <CheckCheck className="w-3.5 h-3.5" /> Mark week read
            </>
          )}
        </button>
      </footer>
    </article>
  );
};

export const WeekCard = React.memo(WeekCardInner);
