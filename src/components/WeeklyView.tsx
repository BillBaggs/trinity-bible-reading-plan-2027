import React, { useState, useRef, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';
import { ChevronLeft, ChevronRight, RotateCcw, Clock, Download, X } from 'lucide-react';
import { READING_PLAN, ReadingDay, ReadingPassage, ReadingWeek, TOTAL_WEEKS } from '../data/readingPlan';
import { MissedDayItem, WeekNote } from '../hooks/useReadingProgress';
import { WeekCard } from './WeekCard';
import { WeekPickerModal } from './WeekPickerModal';
import { getTodayIso } from '../utils/dateUtils';

interface WeekStatusItem {
  weekNumber: number;
  readChapters: number;
  totalChapters: number;
  daysDone: number;
  complete: boolean;
}

interface WeeklyViewProps {
  todayIso?: string;
  selectedWeek: number;
  currentWeek: number;
  onSelectWeek: (weekNumber: number) => void;
  highlightDayId: string | null;
  onClearHighlight: () => void;
  readChapters: Set<string>;
  weekNotes: Record<number, WeekNote>;
  dayNotes: Record<string, string>;
  missedDays: MissedDayItem[];
  weekStatus: WeekStatusItem[];
  onToggleDay: (day: ReadingDay) => void;
  onTogglePassage: (passage: ReadingPassage) => void;
  onToggleChapter: (bookId: string, chapter: number) => void;
  onSetWeekAll: (week: ReadingWeek, markRead: boolean) => void;
  onSetWeekNote: (weekNumber: number, patch: Partial<WeekNote>) => void;
  onSetDayNote: (dayId: string, text: string) => void;
  onOpenBook: (bookId: string) => void;
  onOpenCatchUp: () => void;
  showInstallBanner?: boolean;
  canNativeInstall?: boolean;
  onInstallClick?: () => void;
  onDismissInstall?: () => void;
}

const PANE_GAP_PX = 16;
const DIRECTION_LOCK_PX = 10;
const VELOCITY_THRESHOLD_PX_MS = 0.35;
const ANIM_DURATION_MS = 230;
const ANIM_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest('button, a, input, textarea, select, label'));
}

const noop = () => {};

export const WeeklyView: React.FC<WeeklyViewProps> = ({
  todayIso = getTodayIso(),
  selectedWeek,
  currentWeek,
  onSelectWeek,
  highlightDayId,
  onClearHighlight,
  readChapters,
  weekNotes,
  dayNotes,
  missedDays,
  weekStatus,
  onToggleDay,
  onTogglePassage,
  onToggleChapter,
  onSetWeekAll,
  onSetWeekNote,
  onSetDayNote,
  onOpenBook,
  onOpenCatchUp,
  showInstallBanner = false,
  canNativeInstall = false,
  onInstallClick,
  onDismissInstall,
}) => {
  const [pickerOpen, setPickerOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const animTimerRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);
  const lastTouchEndRef = useRef(0);
  const suppressClickRef = useRef(false);

  // Keep latest navigation values inside refs so native event listeners never go stale
  const navRef = useRef({ selectedWeek, onSelectWeek });
  navRef.current = { selectedWeek, onSelectWeek };

  const gestureRef = useRef<{
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    dragX: number;
    locked: 'none' | 'horizontal' | 'vertical';
    source: 'touch' | 'mouse';
  } | null>(null);

  const canPrev = selectedWeek > 1;
  const canNext = selectedWeek < TOTAL_WEEKS;

  // Clear highlight badge gently after a moment
  useEffect(() => {
    if (!highlightDayId) return;
    const t = window.setTimeout(onClearHighlight, 2800);
    return () => window.clearTimeout(t);
  }, [highlightDayId, onClearHighlight]);

  const clearPendingAnim = useCallback(() => {
    if (animTimerRef.current !== null) {
      window.clearTimeout(animTimerRef.current);
      animTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingAnim, [clearPendingAnim]);

  const applyTrackTransform = useCallback((x: number, withTransition: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.willChange = x === 0 && !withTransition ? 'auto' : 'transform';
    track.style.transition = withTransition ? `transform ${ANIM_DURATION_MS}ms ${ANIM_EASING}` : 'none';
    track.style.transform = x === 0 ? 'translate3d(0px, 0, 0)' : `translate3d(${x}px, 0, 0)`;
  }, []);

  const commitWeekSlide = useCallback(
    (targetWeek: number | null, direction: 'prev' | 'next' | 'snap') => {
      const track = trackRef.current;
      const container = containerRef.current;
      if (!track || !container) return;

      clearPendingAnim();

      const slideDistance = track.offsetWidth + PANE_GAP_PX;
      const targetX =
        direction === 'next' ? -slideDistance : direction === 'prev' ? slideDistance : 0;

      isAnimatingRef.current = true;
      track.style.willChange = 'transform';
      track.style.transition = `transform ${ANIM_DURATION_MS}ms ${ANIM_EASING}`;
      track.style.transform = `translate3d(${targetX}px, 0, 0)`;

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        track.removeEventListener('transitionend', onTransitionEnd);
        clearPendingAnim();

        // Turn transition off, snap back to 0px, AND commit the new week atomically
        // in the exact same paint frame — eliminates the double-slide jump!
        track.style.transition = 'none';
        track.style.transform = 'translate3d(0px, 0, 0)';
        track.style.willChange = 'auto';

        if (targetWeek !== null && targetWeek !== navRef.current.selectedWeek) {
          flushSync(() => {
            navRef.current.onSelectWeek(targetWeek);
          });
        }
        isAnimatingRef.current = false;
      };

      const onTransitionEnd = (ev: TransitionEvent) => {
        if (ev.target === track && ev.propertyName === 'transform') {
          finish();
        }
      };

      track.addEventListener('transitionend', onTransitionEnd);
      // Fallback in case transitionend doesn't fire (e.g. reduced motion or background tab)
      animTimerRef.current = window.setTimeout(finish, ANIM_DURATION_MS + 60);
    },
    [clearPendingAnim]
  );

  const animateToWeek = useCallback(
    (targetWeek: number, direction: 'prev' | 'next') => {
      if (isAnimatingRef.current) return;
      if (targetWeek < 1 || targetWeek > TOTAL_WEEKS) {
        commitWeekSlide(null, 'snap');
        return;
      }
      commitWeekSlide(targetWeek, direction);
    },
    [commitWeekSlide]
  );

  const finishGesture = useCallback(() => {
    const g = gestureRef.current;
    gestureRef.current = null;
    if (!g || g.locked !== 'horizontal') return;

    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 90);

    const width = trackRef.current?.offsetWidth || 360;
    const distanceThreshold = Math.min(64, width * 0.22);
    const { selectedWeek: wk } = navRef.current;

    const flickNext = g.velocityX < -VELOCITY_THRESHOLD_PX_MS && g.dragX < -18;
    const flickPrev = g.velocityX > VELOCITY_THRESHOLD_PX_MS && g.dragX > 18;

    if ((g.dragX < -distanceThreshold || flickNext) && wk < TOTAL_WEEKS) {
      commitWeekSlide(wk + 1, 'next');
    } else if ((g.dragX > distanceThreshold || flickPrev) && wk > 1) {
      commitWeekSlide(wk - 1, 'prev');
    } else {
      commitWeekSlide(null, 'snap');
    }
  }, [commitWeekSlide]);

  // Native touch listeners attached directly to the DOM:
  // - Zero React state updates during drag (pure 60/120fps GPU transform)
  // - Non-passive ONLY cancels default when explicitly locked horizontal,
  //   leaving vertical scrolling 100% native and unblocked!
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (isAnimatingRef.current || e.touches.length !== 1) return;
      if ((e.target as Element)?.closest('input, textarea')) return;
      const t = e.touches[0];
      const now = performance.now();
      gestureRef.current = {
        startX: t.clientX,
        startY: t.clientY,
        lastX: t.clientX,
        lastTime: now,
        velocityX: 0,
        dragX: 0,
        locked: 'none',
        source: 'touch',
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      const g = gestureRef.current;
      if (!g || g.source !== 'touch' || isAnimatingRef.current) return;
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - g.startX;
      const dy = t.clientY - g.startY;

      if (g.locked === 'vertical') return;

      if (g.locked === 'none') {
        const adx = Math.abs(dx);
        const ady = Math.abs(dy);
        if (adx < DIRECTION_LOCK_PX && ady < DIRECTION_LOCK_PX) return;
        if (adx > ady * 1.35) {
          g.locked = 'horizontal';
        } else {
          // Immediately yield to native vertical page scrolling
          g.locked = 'vertical';
          return;
        }
      }

      // Locked horizontal: prevent browser vertical wobble & rubber-band
      if (e.cancelable) e.preventDefault();

      const now = performance.now();
      const dt = Math.max(1, now - g.lastTime);
      const instantV = (t.clientX - g.lastX) / dt;
      g.velocityX = g.velocityX * 0.4 + instantV * 0.6;
      g.lastX = t.clientX;
      g.lastTime = now;

      const { selectedWeek: wk } = navRef.current;
      let clamped = dx;
      if ((dx > 0 && wk <= 1) || (dx < 0 && wk >= TOTAL_WEEKS)) {
        clamped = dx * 0.25;
      }
      g.dragX = clamped;

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          if (gestureRef.current?.locked === 'horizontal') {
            applyTrackTransform(gestureRef.current.dragX, false);
          }
        });
      }
    };

    const onTouchEnd = () => {
      lastTouchEndRef.current = performance.now();
      if (gestureRef.current?.source === 'touch') {
        finishGesture();
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [applyTrackTransform, finishGesture]);

  // Desktop mouse drag support (ignores synthetic mouse events after touch)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (performance.now() - lastTouchEndRef.current < 600) return;
    if (isAnimatingRef.current || e.button !== 0 || isInteractiveTarget(e.target)) return;
    const now = performance.now();
    gestureRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      dragX: 0,
      locked: 'none',
      source: 'mouse',
    };
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const g = gestureRef.current;
      if (!g || g.source !== 'mouse' || isAnimatingRef.current) return;
      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      if (g.locked === 'vertical') return;
      if (g.locked === 'none') {
        const adx = Math.abs(dx);
        const ady = Math.abs(dy);
        if (adx < DIRECTION_LOCK_PX && ady < DIRECTION_LOCK_PX) return;
        if (adx > ady * 1.35) {
          g.locked = 'horizontal';
        } else {
          g.locked = 'vertical';
          return;
        }
      }
      e.preventDefault();
      const now = performance.now();
      const dt = Math.max(1, now - g.lastTime);
      g.velocityX = g.velocityX * 0.4 + ((e.clientX - g.lastX) / dt) * 0.6;
      g.lastX = e.clientX;
      g.lastTime = now;

      const { selectedWeek: wk } = navRef.current;
      let clamped = dx;
      if ((dx > 0 && wk <= 1) || (dx < 0 && wk >= TOTAL_WEEKS)) {
        clamped = dx * 0.25;
      }
      g.dragX = clamped;
      applyTrackTransform(clamped, false);
    };

    const onMouseUp = () => {
      if (gestureRef.current?.source === 'mouse') {
        finishGesture();
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [applyTrackTransform, finishGesture]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (pickerOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft' && canPrev) {
        e.preventDefault();
        animateToWeek(selectedWeek - 1, 'prev');
      } else if (e.key === 'ArrowRight' && canNext) {
        e.preventDefault();
        animateToWeek(selectedWeek + 1, 'next');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pickerOpen, canPrev, canNext, selectedWeek, animateToWeek]);

  const weekObj = READING_PLAN[selectedWeek - 1];
  const prevWeekObj = selectedWeek > 1 ? READING_PLAN[selectedWeek - 2] : null;
  const nextWeekObj = selectedWeek < TOTAL_WEEKS ? READING_PLAN[selectedWeek] : null;

  const isNotCurrentWeek = selectedWeek !== currentWeek;

  return (
    <div className="space-y-1.5">
      {/* Compact Action Pills Row: Catch-Up Queue & Jump to Current Week */}
      {(missedDays.length > 0 || isNotCurrentWeek) && (
        <div className="flex items-center justify-center gap-1.5 flex-wrap animate-fade-in">
          {isNotCurrentWeek && (
            <button
              type="button"
              onClick={() => onSelectWeek(currentWeek)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-wash border border-trinity-gold text-[11px] font-bold text-gold-text active:scale-95 transition-transform"
            >
              <RotateCcw className="w-3 h-3" />
              This week (Wk {currentWeek})
            </button>
          )}
          {missedDays.length > 0 && (
            <button
              type="button"
              onClick={onOpenCatchUp}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-card border border-trinity-gold/70 text-[11px] font-bold text-ink hover:bg-gold-wash active:scale-95 transition-all"
            >
              <Clock className="w-3 h-3 text-gold-text" />
              <span>
                Catch up ·{' '}
                <span className="text-gold-text tabular-nums">{missedDays.length}</span>{' '}
                {missedDays.length === 1 ? 'day' : 'days'}
              </span>
            </button>
          )}
        </div>
      )}

      {/* GPU-composited 3-pane carousel viewport (overflow-x: clip preserves vertical scroll) */}
      <div
        ref={containerRef}
        className="overflow-x-clip relative -mx-1 px-1"
        style={{ touchAction: 'pan-y' }}
        onMouseDown={handleMouseDown}
        onClickCapture={(e) => {
          if (suppressClickRef.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <div
          ref={trackRef}
          className="relative"
          style={{ transform: 'translate3d(0px, 0, 0)' }}
        >
          {prevWeekObj && (
            <div
              aria-hidden="true"
              className="w-full absolute top-0 pointer-events-none"
              style={{ right: `calc(100% + ${PANE_GAP_PX}px)` }}
            >
              <WeekCard
                week={prevWeekObj}
                readChapters={readChapters}
                weekNote={weekNotes[prevWeekObj.weekNumber]}
                dayNotes={dayNotes}
                onToggleDay={noop}
                onTogglePassage={noop}
                onToggleChapter={noop}
                onSetWeekAll={noop}
                onSetWeekNote={noop}
                onSetDayNote={noop}
                onPrevWeek={noop}
                onNextWeek={noop}
                canPrev={prevWeekObj.weekNumber > 1}
                canNext={prevWeekObj.weekNumber < TOTAL_WEEKS}
                todayIso={todayIso}
              />
            </div>
          )}

          <div className="w-full">
            <WeekCard
              week={weekObj}
              readChapters={readChapters}
              weekNote={weekNotes[weekObj.weekNumber]}
              dayNotes={dayNotes}
              onToggleDay={onToggleDay}
              onTogglePassage={onTogglePassage}
              onToggleChapter={onToggleChapter}
              onSetWeekAll={onSetWeekAll}
              onSetWeekNote={onSetWeekNote}
              onSetDayNote={onSetDayNote}
              onOpenBook={onOpenBook}
              onPrevWeek={() => canPrev && animateToWeek(selectedWeek - 1, 'prev')}
              onNextWeek={() => canNext && animateToWeek(selectedWeek + 1, 'next')}
              onOpenPicker={() => setPickerOpen(true)}
              canPrev={canPrev}
              canNext={canNext}
              highlightDayId={highlightDayId}
              todayIso={todayIso}
            />
          </div>

          {nextWeekObj && (
            <div
              aria-hidden="true"
              className="w-full absolute top-0 pointer-events-none"
              style={{ left: `calc(100% + ${PANE_GAP_PX}px)` }}
            >
              <WeekCard
                week={nextWeekObj}
                readChapters={readChapters}
                weekNote={weekNotes[nextWeekObj.weekNumber]}
                dayNotes={dayNotes}
                onToggleDay={noop}
                onTogglePassage={noop}
                onToggleChapter={noop}
                onSetWeekAll={noop}
                onSetWeekNote={noop}
                onSetDayNote={noop}
                onPrevWeek={noop}
                onNextWeek={noop}
                canPrev={nextWeekObj.weekNumber > 1}
                canNext={nextWeekObj.weekNumber < TOTAL_WEEKS}
                todayIso={todayIso}
              />
            </div>
          )}
        </div>
      </div>

      {/* Subtle swipe hint */}
      <p className="text-center text-[10.5px] font-medium text-ink-muted flex items-center justify-center gap-1">
        <ChevronLeft className="w-3 h-3 opacity-60" />
        <span>Swipe between weeks · tap Week {selectedWeek} to jump</span>
        <ChevronRight className="w-3 h-3 opacity-60" />
      </p>

      {/* Obvious, compact dismissible Download / Save Offline card */}
      {showInstallBanner && onInstallClick && (
        <div className="bg-blue-wash border border-trinity-blue/25 rounded-xl px-3 py-2 flex items-center justify-between gap-2 shadow-[0_1px_6px_rgba(18,95,137,0.06)]">
          <button
            type="button"
            onClick={onInstallClick}
            className="flex-1 min-w-0 flex items-center gap-2 text-left active:opacity-80 transition-opacity"
          >
            <span className="w-7 h-7 rounded-lg bg-chip-done text-white flex items-center justify-center shrink-0">
              <Download className="w-3.5 h-3.5" />
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] font-extrabold text-accent-text leading-tight truncate">
                Save to phone for offline use
              </span>
              <span className="block text-[10.5px] font-medium text-ink-muted leading-tight truncate">
                {canNativeInstall ? '1-tap install · no app store' : 'Add to home screen in 10 sec'}
              </span>
            </span>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onInstallClick}
              className="px-2.5 py-1.5 rounded-lg bg-chip-done text-white text-[11.5px] font-bold active:scale-95 transition-transform whitespace-nowrap"
            >
              {canNativeInstall ? 'Install' : 'Save'}
            </button>
            {onDismissInstall && (
              <button
                type="button"
                onClick={onDismissInstall}
                aria-label="Dismiss save offline prompt"
                className="w-6 h-6 rounded-md text-ink-muted hover:text-ink hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      <WeekPickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        selectedWeek={selectedWeek}
        currentWeek={currentWeek}
        weekStatus={weekStatus}
        weekNotes={weekNotes}
        onSelectWeek={onSelectWeek}
      />
    </div>
  );
};
