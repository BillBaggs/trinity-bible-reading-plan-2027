import React, { useEffect } from 'react';
import { X, Check, Minus, ExternalLink, ArrowRight } from 'lucide-react';
import { MissedDayItem } from '../hooks/useReadingProgress';
import { ReadingDay, ReadingPassage, getPassageKeys } from '../data/readingPlan';
import { formatDayLabel } from '../utils/dateUtils';
import { getEsvDayUrl } from '../utils/esv';

interface CatchUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  missedDays: MissedDayItem[];
  readChapters: Set<string>;
  onToggleDay: (day: ReadingDay) => void;
  onTogglePassage: (passage: ReadingPassage) => void;
  onJumpToWeek: (weekNumber: number, highlightDayId?: string) => void;
}

export const CatchUpModal: React.FC<CatchUpModalProps> = ({
  isOpen,
  onClose,
  missedDays,
  readChapters,
  onToggleDay,
  onTogglePassage,
  onJumpToWeek,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Catch-up readings queue"
    >
      <div
        className="w-full max-w-lg max-h-[84dvh] bg-card rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-sheet-up border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-header-bg text-white shrink-0 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-black tracking-tight">Catch-Up Queue</h2>
            <p className="font-serif-italic text-[13px] text-white/85 mt-0.5">
              {missedDays.length === 0
                ? 'You are all caught up — well done!'
                : `${missedDays.length} past ${missedDays.length === 1 ? 'day' : 'days'} remaining · weekends are built for catch-up`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close catch-up queue"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-3 space-y-2.5 pb-safe">
          {missedDays.length === 0 ? (
            <div className="py-10 px-4 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-trinity-gold text-[#1A1D21] flex items-center justify-center mb-3">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <p className="text-[15px] font-bold text-ink">All caught up!</p>
              <p className="font-serif-italic text-[13.5px] text-ink-muted mt-1">
                Every previous reading day has been completed.
              </p>
            </div>
          ) : (
            missedDays.map((item) => {
              const someRead = item.readCount > 0 && item.readCount < item.totalCount;
              return (
                <div
                  key={item.day.id}
                  className="bg-card-subtle rounded-xl border border-line p-2.5 flex items-start gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() => onToggleDay(item.day)}
                    aria-label={`Mark all readings for ${formatDayLabel(item.day.date)} as read`}
                    className="shrink-0 w-10 h-10 flex items-center justify-center rounded-lg active:scale-95 transition-transform"
                  >
                    <span
                      className={`w-[22px] h-[22px] rounded-[5px] border-2 flex items-center justify-center transition-colors ${
                        someRead
                          ? 'bg-gold-wash border-trinity-gold-dark text-gold-text'
                          : 'bg-card border-line-strong hover:border-trinity-blue'
                      }`}
                    >
                      {someRead && <Minus className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-ink-muted tabular-nums">
                        Wk {item.weekNumber} · {formatDayLabel(item.day.date)}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={getEsvDayUrl(item.day)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${formatDayLabel(item.day.date)} in ESV`}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-wash text-accent-text text-[10px] font-bold hover:opacity-80"
                        >
                          ESV <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            onJumpToWeek(item.weekNumber, item.day.id);
                            onClose();
                          }}
                          aria-label={`Go to Week ${item.weekNumber}`}
                          className="w-6 h-6 rounded flex items-center justify-center text-ink-muted hover:text-accent-text"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {item.day.passages.map((passage) => {
                        const pKeys = getPassageKeys(passage);
                        const pRead = pKeys.filter((k) => readChapters.has(k)).length;
                        const pAll = pRead === pKeys.length;
                        const pPart = pRead > 0 && !pAll;
                        return (
                          <button
                            key={passage.id}
                            type="button"
                            onClick={() => onTogglePassage(passage)}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[12.5px] font-semibold border transition-all active:scale-95 ${
                              pAll
                                ? 'bg-chip-done border-chip-done text-white'
                                : pPart
                                  ? 'bg-gold-wash border-trinity-gold text-gold-text'
                                  : 'bg-card border-line-strong text-ink hover:border-trinity-blue/50'
                            }`}
                          >
                            {pAll && <Check className="w-3 h-3 text-trinity-gold stroke-[3]" />}
                            <span>{passage.label}</span>
                            {pPart && (
                              <span className="text-[9.5px] font-bold opacity-80">
                                {pRead}/{pKeys.length}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
