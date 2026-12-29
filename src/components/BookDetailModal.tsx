import React, { useEffect, useMemo } from 'react';
import { X, Check, CalendarDays, ExternalLink } from 'lucide-react';
import { BOOK_MAP } from '../data/books';
import { chapterKey, getBookWeeks } from '../data/readingPlan';
import { getEsvBookUrl } from '../utils/esv';

interface BookDetailModalProps {
  bookId: string | null;
  onClose: () => void;
  readChapters: Set<string>;
  onToggleChapter: (bookId: string, chapter: number) => void;
  onSetBookAll: (bookId: string, markRead: boolean) => void;
  onJumpToWeek: (weekNumber: number) => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  bookId,
  onClose,
  readChapters,
  onToggleChapter,
  onSetBookAll,
  onJumpToWeek,
}) => {
  const book = bookId ? BOOK_MAP[bookId] : null;

  useEffect(() => {
    if (!bookId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [bookId, onClose]);

  const weeks = useMemo(() => (bookId ? getBookWeeks(bookId) : []), [bookId]);

  if (!book) return null;

  const chapters = Array.from({ length: book.chapters }, (_, i) => i + 1);
  const readCount = chapters.filter((ch) => readChapters.has(chapterKey(book.id, ch))).length;
  const firstUnreadChapter =
    chapters.find((ch) => !readChapters.has(chapterKey(book.id, ch))) ?? 1;
  const pct = Math.round((readCount / book.chapters) * 100);
  const allComplete = readCount === book.chapters;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${book.name} chapter tracker`}
    >
      <div
        className="w-full max-w-lg max-h-[85dvh] bg-card rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-sheet-up border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`px-5 py-4 text-white shrink-0 ${
            allComplete ? 'bg-trinity-gold-dark' : 'bg-header-bg'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-widest text-white/80">
                {book.testament === 'OT' ? 'Old Testament' : 'New Testament'} · {book.category}
              </span>
              <h2 className="text-[22px] font-black tracking-tight leading-tight mt-0.5">
                {book.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close book detail"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex-1 h-2 rounded-full bg-white/25 overflow-hidden">
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-[12px] font-bold tabular-nums whitespace-nowrap">
              {readCount}/{book.chapters} ({pct}%)
            </span>
          </div>
        </div>

        <div className="overflow-y-auto p-4 space-y-4 pb-safe">
          {/* Quick Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => onSetBookAll(book.id, true)}
              disabled={allComplete}
              className="flex-1 min-w-[130px] h-10 rounded-xl bg-chip-done text-white text-[13px] font-bold flex items-center justify-center gap-1.5 disabled:opacity-40 active:scale-[0.98] transition-all"
            >
              <Check className="w-4 h-4 stroke-[2.8]" />
              Mark All Read
            </button>
            <a
              href={getEsvBookUrl(book.id, firstUnreadChapter)}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-3.5 rounded-xl bg-blue-wash text-accent-text text-[12.5px] font-bold flex items-center justify-center gap-1.5 hover:opacity-85 active:scale-[0.98] transition-all"
            >
              <span>ESV Ch. {firstUnreadChapter}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onSetBookAll(book.id, false)}
              disabled={readCount === 0}
              className="h-10 px-3.5 rounded-xl border border-line-strong text-ink-soft text-[13px] font-bold hover:bg-card-subtle disabled:opacity-40 active:scale-[0.98] transition-all"
            >
              Clear
            </button>
          </div>

          {/* Chapter Grid */}
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-wide text-ink-muted mb-2">
              Tap any chapter to toggle
            </p>
            <div className="grid grid-cols-5 min-[400px]:grid-cols-6 sm:grid-cols-8 gap-2">
              {chapters.map((ch) => {
                const isRead = readChapters.has(chapterKey(book.id, ch));
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => onToggleChapter(book.id, ch)}
                    aria-pressed={isRead}
                    aria-label={`${book.name} chapter ${ch}${isRead ? ' (read)' : ''}`}
                    className={`h-11 rounded-lg text-[14px] font-bold tabular-nums border transition-all active:scale-95 flex items-center justify-center ${
                      isRead
                        ? 'bg-chip-done border-chip-done text-white shadow-xs'
                        : 'bg-chip-bg border-line-strong text-ink hover:border-trinity-blue hover:bg-blue-wash/40'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weeks in Plan */}
          {weeks.length > 0 && (
            <div className="pt-2 border-t border-line">
              <p className="text-[11.5px] font-bold uppercase tracking-wide text-ink-muted mb-2 flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5" />
                Scheduled in Reading Plan
              </p>
              <div className="flex flex-wrap gap-1.5">
                {weeks.slice(0, 18).map((wk) => (
                  <button
                    key={wk}
                    type="button"
                    onClick={() => {
                      onJumpToWeek(wk);
                      onClose();
                    }}
                    className="px-2.5 py-1 rounded-full bg-blue-wash text-accent-text text-[12px] font-bold hover:bg-trinity-blue hover:text-white transition-colors tabular-nums"
                  >
                    Wk {wk}
                  </button>
                ))}
                {weeks.length > 18 && (
                  <span className="px-2.5 py-1 text-[11.5px] font-medium text-ink-muted">
                    +{weeks.length - 18} more weeks
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
