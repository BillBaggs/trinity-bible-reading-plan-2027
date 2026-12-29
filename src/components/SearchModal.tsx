import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, BookOpen, CalendarDays, ArrowRight } from 'lucide-react';
import { searchPlan } from '../utils/searchPlan';
import { formatDayLabel } from '../utils/dateUtils';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToWeek: (weekNumber: number, highlightDayId?: string) => void;
  onOpenBook: (bookId: string) => void;
}

const SUGGESTIONS = ['Ps 119', 'Rom 8', 'Easter', 'Lent', 'Advent', 'John 1', 'Isa 53'];

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onJumpToWeek,
  onOpenBook,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => searchPlan(query), [query]);
  const hasResults =
    results.books.length > 0 || results.weeks.length > 0 || results.days.length > 0;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search reading plan"
    >
      <div
        className="w-full max-w-lg max-h-[85dvh] bg-card rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-sheet-up border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="p-4 bg-header-bg text-white shrink-0">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-black tracking-tight">Search Readings &amp; Weeks</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-white/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “Ps 119”, “Rom 8”, “Easter”, or “Week 25”"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white/15 placeholder:text-white/60 text-white text-[14px] font-medium border border-white/20 focus:outline-none focus:bg-white/20 focus:border-trinity-gold"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2"
              >
                <X className="w-3.5 h-3.5 text-white/80" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-4 space-y-4 pb-safe">
          {!query.trim() ? (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-2.5">
                Quick jumps
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="px-3 py-1.5 rounded-full bg-blue-wash text-accent-text text-[12.5px] font-bold hover:opacity-85 active:scale-95 transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasResults ? (
            <div className="py-10 text-center">
              <p className="font-serif-italic text-[15px] text-ink-muted">
                No readings matched &ldquo;{query.trim()}&rdquo;.
              </p>
              <p className="text-[12px] text-ink-muted mt-1">
                Try a book name (Genesis, Psalms), passage (Rom 8), or season (Advent).
              </p>
            </div>
          ) : (
            <>
              {results.books.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-2">
                    Books
                  </p>
                  <div className="space-y-1.5">
                    {results.books.map((b) => (
                      <button
                        key={b.bookId}
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenBook(b.bookId);
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-card-subtle border border-line hover:border-trinity-blue/50 text-left transition-all active:scale-[0.99]"
                      >
                        <BookOpen className="w-4 h-4 text-accent-text shrink-0" />
                        <div className="flex-1 min-w-0">
                          <span className="text-[14px] font-bold text-ink">{b.name}</span>
                          <span className="ml-2 text-[11.5px] font-medium text-ink-muted">
                            {b.testament} · {b.chapters} ch.
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-ink-muted shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.weeks.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-2">
                    Weeks &amp; Church Seasons
                  </p>
                  <div className="space-y-1.5">
                    {results.weeks.map((w) => (
                      <button
                        key={w.weekNumber}
                        type="button"
                        onClick={() => {
                          onClose();
                          onJumpToWeek(w.weekNumber);
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-card-subtle border border-line hover:border-trinity-blue/50 text-left transition-all active:scale-[0.99]"
                      >
                        <CalendarDays className="w-4 h-4 text-accent-text shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className="text-[14px] font-bold text-ink">
                              Week {w.weekNumber}
                            </span>
                            <span className="text-[12px] text-ink-muted tabular-nums">
                              {w.dateRange}
                            </span>
                          </div>
                          {w.liturgicalLabel && (
                            <div className="font-serif-italic text-[12.5px] text-accent-text">
                              {w.liturgicalLabel}
                            </div>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 text-ink-muted shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.days.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-2">
                    Daily Readings
                  </p>
                  <div className="space-y-1.5">
                    {results.days.map((d) => (
                      <button
                        key={d.day.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onJumpToWeek(d.weekNumber, d.day.id);
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-card-subtle border border-line hover:border-trinity-blue/50 text-left transition-all active:scale-[0.99]"
                      >
                        <span className="px-2 py-1 rounded-md bg-blue-wash text-accent-text text-[11px] font-extrabold tabular-nums shrink-0">
                          Wk {d.weekNumber}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-[11.5px] font-bold text-ink-muted tabular-nums">
                            Day {d.day.dayIndex} · {formatDayLabel(d.day.date)}
                          </div>
                          <div className="text-[13.5px] font-semibold text-ink truncate">
                            {d.day.passages.map((p) => p.label).join('; ')}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-ink-muted shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
