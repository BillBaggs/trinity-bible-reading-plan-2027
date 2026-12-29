import React, { useState, useMemo } from 'react';
import { Check, Award, ChevronRight, Flame, Trophy, Share2, Clock } from 'lucide-react';
import { BIBLE_BOOKS, BibleBook } from '../data/books';
import { ShareProgressModal } from './ShareProgressModal';

type BookFilter = 'all' | 'OT' | 'NT' | 'in-progress' | 'complete' | 'unread';
type ViewMode = 'sections' | 'order';

interface MilestoneItem {
  id: string;
  label: string;
  achieved: boolean;
  hint: string;
}

interface OverviewStats {
  totalRead: number;
  totalChapters: number;
  totalPercent: number;
  booksCompleted: number;
  booksInProgress: number;
  totalBooks: number;
  otChaptersRead: number;
  otTotalChapters: number;
  otBooksCompleted: number;
  otTotalBooks: number;
  ntChaptersRead: number;
  ntTotalChapters: number;
  ntBooksCompleted: number;
  ntTotalBooks: number;
  daysCompleted: number;
  totalDays: number;
  weeksCompleted: number;
  totalWeeks: number;
  expectedDays: number;
  paceDeltaDays: number;
  currentStreak: number;
  bestStreak: number;
  missedDays: { day: { id: string } }[];
  bookProgress: Record<string, { read: number; total: number; complete: boolean }>;
  milestones: MilestoneItem[];
}

interface OverviewViewProps {
  stats: OverviewStats;
  onSelectBook: (bookId: string) => void;
  onOpenCatchUp?: () => void;
}

const SECTION_ORDER = [
  'Law',
  'History',
  'Poetry & Wisdom',
  'Major Prophets',
  'Minor Prophets',
  'Gospels',
  "Paul's Epistles",
  'General Epistles',
  'Prophecy',
];

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export const OverviewView: React.FC<OverviewViewProps> = ({
  stats,
  onSelectBook,
  onOpenCatchUp,
}) => {
  const [filter, setFilter] = useState<BookFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('sections');
  const [shareOpen, setShareOpen] = useState(false);

  const otPct = (stats.otChaptersRead / stats.otTotalChapters) * 100;
  const ntPct = (stats.ntChaptersRead / stats.ntTotalChapters) * 100;
  const ringOffset = RING_CIRCUMFERENCE * (1 - stats.totalPercent / 100);

  const filteredBooks = useMemo(() => {
    return BIBLE_BOOKS.filter((book) => {
      const p = stats.bookProgress[book.id];
      if (filter === 'OT') return book.testament === 'OT';
      if (filter === 'NT') return book.testament === 'NT';
      if (filter === 'complete') return p.complete;
      if (filter === 'in-progress') return p.read > 0 && !p.complete;
      if (filter === 'unread') return p.read === 0;
      return true;
    });
  }, [filter, stats.bookProgress]);

  const groupedSections = useMemo(() => {
    const groups: { key: string; title: string; testament: string; books: BibleBook[] }[] = [];
    for (const testament of ['OT', 'NT'] as const) {
      for (const cat of SECTION_ORDER) {
        const books = filteredBooks.filter(
          (b) => b.testament === testament && b.category === cat
        );
        if (books.length > 0) {
          const label = testament === 'NT' && cat === 'History' ? 'Acts' : cat;
          groups.push({
            key: `${testament}-${cat}`,
            title: `${testament === 'OT' ? 'Old Testament' : 'New Testament'} · ${label}`,
            testament,
            books,
          });
        }
      }
    }
    return groups;
  }, [filteredBooks]);

  const paceMessage = useMemo(() => {
    if (stats.totalRead === stats.totalChapters) {
      return 'Whole Bible complete! Praise God!';
    }
    if (stats.totalRead === 0) {
      return 'Ready to begin Week 1 whenever you are.';
    }
    if (stats.paceDeltaDays > 0) {
      return `${stats.paceDeltaDays} ${stats.paceDeltaDays === 1 ? 'day' : 'days'} ahead of pace`;
    }
    if (stats.paceDeltaDays === 0) {
      return 'Right on pace with the church year';
    }
    const behind = Math.abs(stats.paceDeltaDays);
    return `${behind} ${behind === 1 ? 'day' : 'days'} behind — weekends are built for catch-up`;
  }, [stats]);

  const achievedMilestones = stats.milestones.filter((m) => m.achieved).length;

  return (
    <div className="space-y-3">
      {/* Hero Progress Banner */}
      <section className="rounded-2xl bg-trinity-blue dark:bg-[#134663] text-white p-4 shadow-[0_6px_24px_rgba(18,95,137,0.22)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.4)] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/[0.05] pointer-events-none"
        />

        <div className="flex items-center gap-4 relative">
          <div className="relative w-[108px] h-[108px] shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 108 108" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle
                cx="54"
                cy="54"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="9"
              />
              <circle
                cx="54"
                cy="54"
                r={RING_RADIUS}
                fill="none"
                stroke="#C6AF7D"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={ringOffset}
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[22px] font-black leading-none tabular-nums">
                {stats.totalPercent < 10 && stats.totalPercent > 0
                  ? `${stats.totalPercent.toFixed(1)}%`
                  : `${Math.round(stats.totalPercent)}%`}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-white/75 mt-1">
                Complete
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="text-[19px] font-black tracking-tight leading-tight">
              Your Reading Progress
            </h2>
            <div className="w-12 h-[2px] bg-trinity-gold my-2 rounded-full" />
            <p className="font-serif-italic text-[13.5px] text-white/90 leading-snug">
              {paceMessage}
            </p>
            <div className="mt-2.5 flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-bold text-white transition-colors active:scale-95"
              >
                <Share2 className="w-3 h-3 text-trinity-gold" />
                Share
              </button>
              {stats.missedDays.length > 0 && onOpenCatchUp && (
                <button
                  type="button"
                  onClick={onOpenCatchUp}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-trinity-gold/25 border border-trinity-gold/60 text-[11px] font-bold text-trinity-gold hover:bg-trinity-gold/35 transition-colors active:scale-95"
                >
                  <Clock className="w-3 h-3" />
                  {stats.missedDays.length} to catch up
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-4 gap-2 text-center">
          <div>
            <div className="text-[16px] font-black leading-tight tabular-nums">
              {stats.totalRead.toLocaleString()}
            </div>
            <div className="text-[10px] font-medium text-white/75 mt-0.5 tabular-nums">
              / {stats.totalChapters.toLocaleString()} ch.
            </div>
          </div>
          <div>
            <div className="text-[16px] font-black leading-tight tabular-nums text-trinity-gold">
              {stats.booksCompleted}
            </div>
            <div className="text-[10px] font-medium text-white/75 mt-0.5 tabular-nums">
              / {stats.totalBooks} books
            </div>
          </div>
          <div>
            <div className="text-[16px] font-black leading-tight tabular-nums">
              {stats.daysCompleted}
            </div>
            <div className="text-[10px] font-medium text-white/75 mt-0.5 tabular-nums">
              / {stats.totalDays} days
            </div>
          </div>
          <div>
            <div className="text-[16px] font-black leading-tight tabular-nums">
              {stats.weeksCompleted}
            </div>
            <div className="text-[10px] font-medium text-white/75 mt-0.5 tabular-nums">
              / {stats.totalWeeks} wks
            </div>
          </div>
        </div>
      </section>

      {/* Streak Strip (Current & Best, with weekend grace) */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-card rounded-xl p-3.5 border border-line shadow-[0_1px_6px_rgba(18,95,137,0.05)] flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              stats.currentStreak > 0
                ? 'bg-gold-wash text-gold-text'
                : 'bg-card-subtle text-ink-muted'
            }`}
          >
            <Flame className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[18px] font-black leading-none text-ink tabular-nums">
              {stats.currentStreak}
              <span className="text-[11px] font-bold text-ink-muted ml-1">
                {stats.currentStreak === 1 ? 'day' : 'days'}
              </span>
            </div>
            <div className="text-[10.5px] font-semibold text-ink-muted mt-1 leading-tight">
              Current streak
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl p-3.5 border border-line shadow-[0_1px_6px_rgba(18,95,137,0.05)] flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              stats.bestStreak > 0
                ? 'bg-blue-wash text-accent-text'
                : 'bg-card-subtle text-ink-muted'
            }`}
          >
            <Trophy className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[18px] font-black leading-none text-ink tabular-nums">
              {stats.bestStreak}
              <span className="text-[11px] font-bold text-ink-muted ml-1">
                {stats.bestStreak === 1 ? 'day' : 'days'}
              </span>
            </div>
            <div className="text-[10.5px] font-semibold text-ink-muted mt-1 leading-tight whitespace-nowrap">
              Best streak
            </div>
          </div>
        </div>
      </div>
      <p className="text-[10.5px] font-medium text-ink-muted text-center -mt-2">
        Rest days (Sat &amp; Sun) never break your streak.
      </p>

      {/* Old & New Testament Breakdown */}
      <div className="grid grid-cols-2 gap-3">
        {[
          {
            key: 'OT' as const,
            title: 'Old Testament',
            booksDone: stats.otBooksCompleted,
            booksTotal: stats.otTotalBooks,
            chDone: stats.otChaptersRead,
            chTotal: stats.otTotalChapters,
            pct: otPct,
          },
          {
            key: 'NT' as const,
            title: 'New Testament',
            booksDone: stats.ntBooksCompleted,
            booksTotal: stats.ntTotalBooks,
            chDone: stats.ntChaptersRead,
            chTotal: stats.ntTotalChapters,
            pct: ntPct,
          },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilter(filter === t.key ? 'all' : t.key)}
            className={`text-left bg-card rounded-xl p-3.5 border transition-all shadow-[0_1px_6px_rgba(18,95,137,0.05)] active:scale-[0.98] ${
              filter === t.key
                ? 'border-trinity-blue ring-1 ring-trinity-blue/40'
                : 'border-line hover:border-trinity-blue/50'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[11.5px] font-black uppercase tracking-wide text-accent-text">
                {t.title}
              </span>
              <span className="text-[12px] font-bold text-ink-soft tabular-nums">
                {Math.round(t.pct)}%
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-line overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  t.pct === 100 ? 'bg-trinity-gold' : 'bg-trinity-blue dark:bg-[#3898c9]'
                }`}
                style={{ width: `${t.pct}%` }}
              />
            </div>
            <div className="mt-2 text-[11px] font-semibold text-ink-muted tabular-nums">
              {t.booksDone}/{t.booksTotal} books · {t.chDone}/{t.chTotal} ch.
            </div>
          </button>
        ))}
      </div>

      {/* Milestones Strip */}
      <section className="bg-card rounded-2xl border border-line p-4 shadow-[0_1px_6px_rgba(18,95,137,0.05)]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-black uppercase tracking-wide text-accent-text flex items-center gap-1.5">
            <Award className="w-4 h-4 text-gold-text" />
            Milestones
          </h3>
          <span className="text-[11px] font-bold text-ink-muted tabular-nums">
            {achievedMilestones}/{stats.milestones.length} earned
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {stats.milestones.map((m) => (
            <div
              key={m.id}
              className={`shrink-0 px-3 py-2 rounded-xl border text-center min-w-[84px] transition-all ${
                m.achieved
                  ? 'bg-gold-wash border-trinity-gold text-gold-text'
                  : 'bg-card-subtle border-line text-ink-muted/75'
              }`}
            >
              <div
                className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center mb-1 ${
                  m.achieved
                    ? 'bg-trinity-gold text-[#1A1D21]'
                    : 'bg-line text-ink-muted'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <div className="text-[11px] font-bold leading-tight whitespace-nowrap">
                {m.label}
              </div>
              <div className="text-[9.5px] font-medium opacity-80 mt-0.5">{m.hint}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Books Progress Section */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[16px] font-black text-ink tracking-tight">
            Books of the Bible
          </h3>
          <div className="inline-flex rounded-lg bg-line p-0.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setViewMode('sections')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewMode === 'sections'
                  ? 'bg-card text-accent-text shadow-xs'
                  : 'text-ink-soft'
              }`}
            >
              Sections
            </button>
            <button
              type="button"
              onClick={() => setViewMode('order')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewMode === 'order'
                  ? 'bg-card text-accent-text shadow-xs'
                  : 'text-ink-soft'
              }`}
            >
              1–66
            </button>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {(
            [
              ['all', `All (${stats.totalBooks})`],
              ['OT', `OT (${stats.otTotalBooks})`],
              ['NT', `NT (${stats.ntTotalBooks})`],
              ['in-progress', `Reading (${stats.booksInProgress})`],
              ['complete', `Done (${stats.booksCompleted})`],
              ['unread', 'Unread'],
            ] as [BookFilter, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-bold border transition-all active:scale-95 ${
                filter === key
                  ? 'bg-chip-done border-chip-done text-white'
                  : 'bg-card border-line-strong text-ink-soft hover:border-trinity-blue/50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {filteredBooks.length === 0 ? (
          <div className="bg-card rounded-2xl border border-line p-8 text-center">
            <p className="font-serif-italic text-[15px] text-ink-muted">
              No books match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-3 px-4 py-1.5 rounded-full bg-blue-wash text-accent-text text-[12px] font-bold"
            >
              Show all 66 books
            </button>
          </div>
        ) : viewMode === 'sections' ? (
          <div className="space-y-3">
            {groupedSections.map((group) => {
              const doneInGroup = group.books.filter(
                (b) => stats.bookProgress[b.id].complete
              ).length;
              return (
                <div
                  key={group.key}
                  className="bg-card rounded-2xl border border-line overflow-hidden shadow-[0_1px_6px_rgba(18,95,137,0.04)]"
                >
                  <div className="bg-week-header border-l-[5px] border-l-trinity-blue px-3.5 py-2 flex items-center justify-between gap-2">
                    <span className="text-[12px] font-extrabold text-accent-text uppercase tracking-wide">
                      {group.title}
                    </span>
                    <span className="text-[11px] font-bold text-ink-soft tabular-nums">
                      {doneInGroup}/{group.books.length}
                    </span>
                  </div>
                  <div className="p-2.5 grid grid-cols-2 gap-2">
                    {group.books.map((book) => (
                      <BookTile
                        key={book.id}
                        book={book}
                        progress={stats.bookProgress[book.id]}
                        onClick={() => onSelectBook(book.id)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-card rounded-2xl border border-line p-2.5 grid grid-cols-2 gap-2 shadow-[0_1px_6px_rgba(18,95,137,0.04)]">
            {filteredBooks.map((book) => (
              <BookTile
                key={book.id}
                book={book}
                progress={stats.bookProgress[book.id]}
                onClick={() => onSelectBook(book.id)}
              />
            ))}
          </div>
        )}
      </section>

      <ShareProgressModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        stats={{
          totalRead: stats.totalRead,
          totalChapters: stats.totalChapters,
          totalPercent: stats.totalPercent,
          booksCompleted: stats.booksCompleted,
          totalBooks: stats.totalBooks,
          daysCompleted: stats.daysCompleted,
          totalDays: stats.totalDays,
          weeksCompleted: stats.weeksCompleted,
          totalWeeks: stats.totalWeeks,
          currentStreak: stats.currentStreak,
          bestStreak: stats.bestStreak,
        }}
      />
    </div>
  );
};

interface BookTileProps {
  book: BibleBook;
  progress: { read: number; total: number; complete: boolean };
  onClick: () => void;
}

const BookTile: React.FC<BookTileProps> = ({ book, progress, onClick }) => {
  const pct = progress.total > 0 ? Math.round((progress.read / progress.total) * 100) : 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left p-2.5 rounded-xl border transition-all active:scale-[0.97] flex flex-col justify-between gap-1.5 min-h-[68px] ${
        progress.complete
          ? 'bg-gold-wash border-trinity-gold hover:opacity-95'
          : progress.read > 0
            ? 'bg-blue-wash border-trinity-blue/40 hover:border-trinity-blue'
            : 'bg-card-subtle border-line hover:border-trinity-blue/40'
      }`}
    >
      <div className="flex items-start justify-between gap-1">
        <span
          className={`text-[13px] font-bold leading-tight ${
            progress.complete ? 'text-gold-text' : 'text-ink'
          }`}
        >
          {book.name}
        </span>
        {progress.complete ? (
          <span className="w-4 h-4 rounded-full bg-trinity-gold text-[#1A1D21] flex items-center justify-center shrink-0 mt-0.5">
            <Check className="w-2.5 h-2.5 stroke-[3.5]" />
          </span>
        ) : (
          <ChevronRight className="w-3.5 h-3.5 text-ink-muted shrink-0 mt-0.5" />
        )}
      </div>

      <div>
        <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              progress.complete ? 'bg-trinity-gold' : 'bg-trinity-blue dark:bg-[#3898c9]'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-1 flex items-center justify-between text-[10.5px] font-semibold tabular-nums text-ink-muted">
          <span>
            {progress.read}/{progress.total} ch.
          </span>
          <span>{pct}%</span>
        </div>
      </div>
    </button>
  );
};
