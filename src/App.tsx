import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { RotateCcw, X, Search, Type } from 'lucide-react';
import { useReadingProgress } from './hooks/useReadingProgress';
import { useTodayIso } from './hooks/useTodayIso';
import { useInstallPrompt } from './hooks/useInstallPrompt';
import { getCurrentWeekNumber } from './utils/dateUtils';
import { TrinityMark } from './components/TrinityLogo';
import { WeeklyView } from './components/WeeklyView';
import { OverviewView } from './components/OverviewView';
import { InfoView } from './components/InfoView';
import { BottomNav, AppTab } from './components/BottomNav';
import { BookDetailModal } from './components/BookDetailModal';
import { SearchModal } from './components/SearchModal';
import { AppearanceModal } from './components/AppearanceModal';
import { CatchUpModal } from './components/CatchUpModal';
import { InstallModal } from './components/InstallModal';

export function App() {
  const todayIso = useTodayIso();
  const currentWeek = useMemo(() => getCurrentWeekNumber(todayIso), [todayIso]);
  const prevCurrentWeekRef = useRef(currentWeek);
  const [activeTab, setActiveTab] = useState<AppTab>('weekly');
  const [selectedWeek, setSelectedWeek] = useState<number>(currentWeek);

  // If the calendar rolls into a new week while the PWA stays open, advance only
  // when the user was already sitting on the previous "current week".
  useEffect(() => {
    const prevCurrent = prevCurrentWeekRef.current;
    prevCurrentWeekRef.current = currentWeek;
    if (prevCurrent !== currentWeek) {
      setSelectedWeek((sel) => (sel === prevCurrent ? currentWeek : sel));
    }
  }, [currentWeek]);
  const [highlightDayId, setHighlightDayId] = useState<string | null>(null);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [catchUpOpen, setCatchUpOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);

  const install = useInstallPrompt();

  const handleInstallAction = useCallback(async () => {
    if (install.canNativePrompt) {
      const outcome = await install.triggerNativeInstall();
      if (outcome === 'unavailable') {
        setInstallOpen(true);
      }
      return;
    }
    setInstallOpen(true);
  }, [install]);

  const {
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
  } = useReadingProgress(todayIso);

  const handleJumpToWeek = useCallback((weekNum: number, dayId?: string) => {
    setSelectedWeek(weekNum);
    setHighlightDayId(dayId ?? null);
    setActiveTab('weekly');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearHighlight = useCallback(() => {
    setHighlightDayId(null);
  }, []);

  return (
    <div className="min-h-dvh bg-page text-ink flex flex-col overflow-x-clip">
      {/* Compact Branded Top Bar */}
      <header className="sticky top-0 z-30 bg-header-bg text-white shadow-[0_2px_10px_rgba(18,95,137,0.18)] pt-safe">
        <div className="max-w-lg mx-auto px-3 h-[46px] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleJumpToWeek(currentWeek)}
            className="flex items-center gap-2 text-left min-w-0 active:opacity-80 transition-opacity"
          >
            <TrinityMark className="w-7 h-7" colorClass="bg-white" />
            <div className="min-w-0">
              <div className="text-[13px] font-black tracking-tight leading-none truncate">
                Trinity Bible Plan
              </div>
              <div className="font-serif-italic text-[10.5px] text-white/85 leading-tight mt-0.5 truncate">
                Church year · 2027 (ESV)
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search readings"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center active:scale-95 transition-all"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setAppearanceOpen(true)}
              aria-label="Display settings"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center active:scale-95 transition-all"
            >
              <Type className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab(activeTab === 'overview' ? 'weekly' : 'overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label={`Overall progress: ${stats.totalRead} of ${stats.totalChapters} chapters read`}
              className="flex flex-col items-end px-2 py-0.5 rounded-lg bg-white/12 hover:bg-white/20 active:scale-95 transition-all"
            >
              <span className="text-[11px] font-black leading-none tabular-nums text-trinity-gold">
                {stats.totalPercent < 10 && stats.totalPercent > 0
                  ? `${stats.totalPercent.toFixed(1)}%`
                  : `${Math.round(stats.totalPercent)}%`}
              </span>
              <span className="text-[8.5px] font-semibold text-white/80 leading-tight mt-0.5 tabular-nums">
                {stats.totalRead}/{stats.totalChapters}
              </span>
            </button>
          </div>
        </div>
        <div className="h-[2px] bg-trinity-gold w-full" aria-hidden="true" />
      </header>

      {/* Main Scroll Area */}
      <main className="flex-1 w-full max-w-lg mx-auto px-2.5 pt-2 pb-[64px]">
        {activeTab === 'weekly' && (
          <WeeklyView
            todayIso={todayIso}
            selectedWeek={selectedWeek}
            currentWeek={currentWeek}
            onSelectWeek={setSelectedWeek}
            highlightDayId={highlightDayId}
            onClearHighlight={handleClearHighlight}
            readChapters={readChapters}
            weekNotes={weekNotes}
            dayNotes={dayNotes}
            missedDays={stats.missedDays}
            weekStatus={stats.weekStatus}
            onToggleDay={toggleDay}
            onTogglePassage={togglePassage}
            onToggleChapter={toggleChapter}
            onSetWeekAll={setWeekAll}
            onSetWeekNote={setWeekNote}
            onSetDayNote={setDayNote}
            onOpenBook={(bookId) => setSelectedBookId(bookId)}
            onOpenCatchUp={() => setCatchUpOpen(true)}
            showInstallBanner={!install.isInstalled && !install.bannerDismissed}
            canNativeInstall={install.canNativePrompt}
            onInstallClick={handleInstallAction}
            onDismissInstall={install.dismissBanner}
          />
        )}

        {activeTab === 'overview' && (
          <OverviewView
            stats={stats}
            onSelectBook={(bookId) => setSelectedBookId(bookId)}
            onOpenCatchUp={() => setCatchUpOpen(true)}
          />
        )}

        {activeTab === 'info' && (
          <InfoView
            totalRead={stats.totalRead}
            totalChapters={stats.totalChapters}
            notesCount={stats.notesCount}
            readChapters={readChapters}
            settings={settings}
            isInstalled={install.isInstalled}
            offlineReady={install.offlineReady}
            canNativeInstall={install.canNativePrompt}
            onInstallClick={handleInstallAction}
            onShowInstallSteps={() => setInstallOpen(true)}
            onUpdateSettings={updateSettings}
            onExportJson={exportJson}
            onImportJson={importJson}
            onResetAll={resetAll}
          />
        )}
      </main>

      {/* Undo Toast */}
      {undoState && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[60px] inset-x-0 z-40 px-4 flex justify-center pointer-events-none"
        >
          <div className="pointer-events-auto max-w-sm w-full bg-[#1A2630] text-white rounded-xl px-3.5 py-2.5 shadow-xl flex items-center justify-between gap-3 animate-sheet-up border border-white/15">
            <span className="text-[12.5px] font-medium truncate">{undoState.message}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={applyUndo}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-trinity-gold text-[#1A1D21] text-[12px] font-extrabold active:scale-95 transition-transform"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Undo
              </button>
              <button
                type="button"
                onClick={dismissUndo}
                aria-label="Dismiss"
                className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white/75" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <BookDetailModal
        bookId={selectedBookId}
        onClose={() => setSelectedBookId(null)}
        readChapters={readChapters}
        onToggleChapter={toggleChapter}
        onSetBookAll={setBookAll}
        onJumpToWeek={(wk) => handleJumpToWeek(wk)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToWeek={handleJumpToWeek}
        onOpenBook={(bookId) => setSelectedBookId(bookId)}
      />

      <AppearanceModal
        isOpen={appearanceOpen}
        onClose={() => setAppearanceOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
      />

      <CatchUpModal
        isOpen={catchUpOpen}
        onClose={() => setCatchUpOpen(false)}
        missedDays={stats.missedDays}
        readChapters={readChapters}
        onToggleDay={toggleDay}
        onTogglePassage={togglePassage}
        onJumpToWeek={handleJumpToWeek}
      />

      <InstallModal
        isOpen={installOpen}
        onClose={() => setInstallOpen(false)}
        platform={install.platform}
        isInAppBrowser={install.isInAppBrowser}
        isInstalled={install.isInstalled}
        canNativePrompt={install.canNativePrompt}
        offlineReady={install.offlineReady}
        onNativeInstall={install.triggerNativeInstall}
      />

      {/* Bottom Tab Bar */}
      <BottomNav
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        totalPercent={stats.totalPercent}
      />
    </div>
  );
}

export default App;
