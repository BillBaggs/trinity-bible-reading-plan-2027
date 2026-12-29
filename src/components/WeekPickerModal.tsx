import React, { useEffect, useRef } from 'react';
import { X, Check, NotebookPen } from 'lucide-react';
import { READING_PLAN } from '../data/readingPlan';
import { WeekNote } from '../hooks/useReadingProgress';

interface WeekStatusItem {
  weekNumber: number;
  readChapters: number;
  totalChapters: number;
  daysDone: number;
  complete: boolean;
}

interface WeekPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedWeek: number;
  currentWeek: number;
  weekStatus: WeekStatusItem[];
  weekNotes: Record<number, WeekNote>;
  onSelectWeek: (weekNumber: number) => void;
}

export const WeekPickerModal: React.FC<WeekPickerModalProps> = ({
  isOpen,
  onClose,
  selectedWeek,
  currentWeek,
  weekStatus,
  weekNotes,
  onSelectWeek,
}) => {
  const activeItemRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => {
      activeItemRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
    }, 30);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Jump to week"
    >
      <div
        className="w-full max-w-lg max-h-[82dvh] bg-card rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-sheet-up border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 bg-header-bg text-white shrink-0">
          <div>
            <h2 className="text-[17px] font-black tracking-tight">Jump to Week</h2>
            <p className="font-serif-italic text-[13px] text-white/85">
              52 weeks · Dec 28, 2026 – Dec 24, 2027
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close week picker"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-3 grid grid-cols-1 gap-1.5 pb-safe">
          {READING_PLAN.map((week, idx) => {
            const st = weekStatus[idx];
            const isSelected = week.weekNumber === selectedWeek;
            const isCurrent = week.weekNumber === currentWeek;
            const hasNote = Boolean(
              weekNotes[week.weekNumber]?.notes?.trim() ||
                weekNotes[week.weekNumber]?.memoryVerse?.trim()
            );
            const pct = st.totalChapters ? Math.round((st.readChapters / st.totalChapters) * 100) : 0;

            return (
              <button
                key={week.weekNumber}
                ref={isSelected ? activeItemRef : undefined}
                type="button"
                onClick={() => {
                  onSelectWeek(week.weekNumber);
                  onClose();
                }}
                className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl border transition-all active:scale-[0.99] ${
                  isSelected
                    ? 'bg-blue-wash border-trinity-blue ring-1 ring-trinity-blue/30'
                    : 'bg-card border-line hover:bg-card-subtle'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 font-black text-[13px] tabular-nums ${
                    st.complete
                      ? 'bg-trinity-gold text-[#1A1D21]'
                      : isSelected
                        ? 'bg-trinity-blue text-white'
                        : 'bg-week-header text-accent-text'
                  }`}
                >
                  {st.complete ? <Check className="w-4 h-4 stroke-[3]" /> : week.weekNumber}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[14px] font-bold text-ink">
                      Week {week.weekNumber}
                    </span>
                    <span className="text-[12px] font-medium text-ink-muted tabular-nums">
                      {week.dateRange}
                    </span>
                    {isCurrent && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider bg-trinity-gold text-[#1A1D21]">
                        This Week
                      </span>
                    )}
                    {hasNote && (
                      <NotebookPen className="w-3 h-3 text-gold-text" aria-label="Has notes" />
                    )}
                  </div>
                  {week.liturgicalLabel && (
                    <div className="font-serif-italic text-[12.5px] text-accent-text truncate">
                      {week.liturgicalLabel}
                    </div>
                  )}
                </div>

                <div className="shrink-0 text-right w-14">
                  <div className="text-[11px] font-bold text-ink-soft tabular-nums">
                    {st.daysDone}/5 days
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-line overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        st.complete ? 'bg-trinity-gold' : 'bg-trinity-blue dark:bg-[#3898c9]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
