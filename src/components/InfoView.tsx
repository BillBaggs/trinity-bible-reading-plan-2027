import React, { useRef, useState } from 'react';
import {
  Download,
  Upload,
  Trash2,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  CalendarPlus,
  Type,
  Sun,
  Moon,
  Monitor,
  FileText,
  WifiOff,
  HelpCircle,
} from 'lucide-react';
import { TrinityLogoFull } from './TrinityLogo';
import { AppSettings, ThemeMode } from '../hooks/useReadingProgress';
import { buildPlanIcs } from '../utils/icsExport';

interface InfoViewProps {
  totalRead: number;
  totalChapters: number;
  notesCount: number;
  readChapters: Set<string>;
  settings: AppSettings;
  isInstalled: boolean;
  offlineReady: boolean;
  canNativeInstall: boolean;
  onInstallClick: () => void;
  onShowInstallSteps: () => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onExportJson: () => string;
  onImportJson: (raw: string) => { ok: boolean; count?: number; notesCount?: number; error?: string };
  onResetAll: () => void;
}

const TIME_OPTIONS = [
  { value: '06:30', label: '6:30 AM' },
  { value: '07:00', label: '7:00 AM' },
  { value: '08:00', label: '8:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '20:00', label: '8:00 PM' },
  { value: 'all-day', label: 'All day' },
];

export const InfoView: React.FC<InfoViewProps> = ({
  totalRead,
  totalChapters,
  notesCount,
  readChapters,
  settings,
  isInstalled,
  offlineReady,
  canNativeInstall,
  onInstallClick,
  onShowInstallSteps,
  onUpdateSettings,
  onExportJson,
  onImportJson,
  onResetAll,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Calendar (.ics) export controls
  const [calTime, setCalTime] = useState('07:00');
  const [calAlarm, setCalAlarm] = useState(true);
  const [calOnlyUnread, setCalOnlyUnread] = useState(true);
  const [calMessage, setCalMessage] = useState<string | null>(null);

  const handleExport = () => {
    const json = onExportJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `trinity-bible-plan-2027-backup-${dateTag}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: 'Backup downloaded (progress, notes & settings).' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportJson(String(reader.result ?? ''));
      if (result.ok) {
        const notePart =
          result.notesCount && result.notesCount > 0
            ? ` and ${result.notesCount} note${result.notesCount === 1 ? '' : 's'}`
            : '';
        setFeedback({
          type: 'ok',
          text: `Restored ${result.count ?? 0} read chapters${notePart}.`,
        });
      } else {
        setFeedback({
          type: 'error',
          text: result.error ?? 'Could not import backup.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadIcs = () => {
    const { ics, eventCount } = buildPlanIcs({
      time: calTime === 'all-day' ? null : calTime,
      durationMinutes: 20,
      alarmMinutesBefore: calAlarm && calTime !== 'all-day' ? 0 : null,
      onlyUnread: calOnlyUnread,
      readChapters,
    });
    if (eventCount === 0) {
      setCalMessage('All readings are already marked complete!');
      return;
    }
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'trinity-bible-reading-plan-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setCalMessage(`Downloaded ${eventCount} weekday reminders (.ics) with ESV links.`);
  };

  return (
    <div className="space-y-3">
      {/* Digital Cover Card matching Page 1 of the PDF */}
      <article className="bg-card rounded-2xl border border-line overflow-hidden shadow-[0_2px_16px_rgba(18,95,137,0.08)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.35)]">
        <header className="bg-trinity-blue dark:bg-[#134663] text-white px-5 py-6 text-center">
          <h2 className="text-[28px] font-black leading-[1.08] tracking-tight">
            The Church Bible
            <br />
            Reading Plan
          </h2>
          <div className="w-32 h-[2.5px] bg-trinity-gold mx-auto my-4 rounded-full" />
          <p className="font-serif-italic text-[17px] text-white/95">
            The whole Bible through the church year
          </p>
          <p className="mt-2 text-[13.5px] font-medium text-white/85 tracking-wide">
            December 28, 2026 – December 24, 2027
          </p>
        </header>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-[19px] font-black text-accent-text tracking-tight mb-2.5">
              How to use
            </h3>
            <div className="space-y-3 text-[14.5px] leading-[1.6] text-ink-soft">
              <p>
                This Bible reading plan takes you through the whole Bible in a year. There are
                only five readings per week, leaving two days for catch-up or deeper study and
                memorization of a passage you have already read.
              </p>
              <p>
                Each day pairs the Old and the New Testaments, and the Psalms and Proverbs are
                spread throughout the year with books and chapters to which they are thematically
                connected and cross-referenced. This plan also follows the liturgical calendar, so
                that your readings match the focus of the corporate worship of the local church.
              </p>
            </div>
          </section>

          <div className="flex justify-center py-2">
            <TrinityLogoFull
              className="w-64 aspect-[711/207]"
              colorClass="bg-trinity-blue dark:bg-[#dce8f0]"
            />
          </div>

          <div className="w-24 h-[2px] bg-trinity-gold mx-auto rounded-full" />

          <blockquote className="text-center pb-1">
            <p className="font-serif-italic text-[19px] leading-[1.45] text-accent-text">
              &ldquo;Open my eyes, that I may behold wondrous things out of your law.&rdquo;
            </p>
            <footer className="mt-2 text-[13px] font-medium text-accent-text/85">
              Psalm 119:18 (ESV)
            </footer>
          </blockquote>

          <div className="flex justify-center pt-1">
            <a
              href={`${import.meta.env.BASE_URL}Trinity_Bible_Reading_Plan_2027.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-wash text-accent-text text-[12.5px] font-bold hover:opacity-85 active:scale-[0.98] transition-all"
            >
              <FileText className="w-4 h-4" />
              View / Print Original PDF
            </a>
          </div>
        </div>
      </article>

      {/* Prominent Save / Download Offline Card right at top of Plan Info */}
      <section className="bg-blue-wash rounded-2xl border border-trinity-blue/30 p-4 space-y-3 shadow-[0_2px_10px_rgba(18,95,137,0.08)]">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-chip-done text-white flex items-center justify-center shrink-0">
            {isInstalled ? <CheckCircle2 className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-[14.5px] font-black text-accent-text leading-tight">
                {isInstalled ? 'Saved to Your Phone' : 'Save App for Offline Use'}
              </h3>
              {offlineReady && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-card border border-trinity-blue/25 text-[10px] font-bold text-accent-text">
                  <WifiOff className="w-2.5 h-2.5" /> Offline ready
                </span>
              )}
            </div>
            <p className="text-[12.5px] text-ink-soft leading-snug mt-1">
              {isInstalled
                ? 'Installed on your home screen. All 52 weeks, fonts, and your progress stay saved offline.'
                : 'Add Trinity Bible Plan right to your Home Screen — opens full-screen, works offline, no app store required.'}
            </p>
          </div>
        </div>

        {!isInstalled && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onInstallClick}
              className="flex-1 h-10 rounded-xl bg-chip-done text-white text-[13px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
            >
              <Download className="w-4 h-4" />
              {canNativeInstall ? 'Install App (1 Tap)' : 'Save to Home Screen'}
            </button>
            {canNativeInstall && (
              <button
                type="button"
                onClick={onShowInstallSteps}
                aria-label="Show manual install instructions"
                className="h-10 px-3 rounded-xl border border-line-strong bg-card text-ink-soft hover:text-accent-text flex items-center justify-center"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </section>

      {/* Display Settings (Theme & Text Size) */}
      <section className="bg-card rounded-2xl border border-line p-4 space-y-3.5 shadow-[0_1px_6px_rgba(18,95,137,0.05)]">
        <h3 className="text-[14px] font-black text-accent-text tracking-tight flex items-center gap-2">
          <Type className="w-4 h-4" />
          Display Preferences
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ['light', 'Light', Sun],
              ['dark', 'Dark', Moon],
              ['system', 'Auto', Monitor],
            ] as [ThemeMode, string, React.ComponentType<{ className?: string }>][]
          ).map(([mode, label, Icon]) => {
            const active = settings.theme === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onUpdateSettings({ theme: mode })}
                className={`h-10 rounded-xl border text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                  active
                    ? 'bg-chip-done border-chip-done text-white'
                    : 'bg-card-subtle border-line text-ink-soft hover:border-trinity-blue/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onUpdateSettings({ textSize: 'standard' })}
            className={`h-10 rounded-xl border text-[12.5px] font-bold transition-all active:scale-95 ${
              settings.textSize === 'standard'
                ? 'bg-chip-done border-chip-done text-white'
                : 'bg-card-subtle border-line text-ink-soft hover:border-trinity-blue/50'
            }`}
          >
            Standard Text
          </button>
          <button
            type="button"
            onClick={() => onUpdateSettings({ textSize: 'large' })}
            className={`h-10 rounded-xl border text-[13.5px] font-bold transition-all active:scale-95 ${
              settings.textSize === 'large'
                ? 'bg-chip-done border-chip-done text-white'
                : 'bg-card-subtle border-line text-ink-soft hover:border-trinity-blue/50'
            }`}
          >
            Large Text
          </button>
        </div>
      </section>

      {/* Calendar Reminders (.ics export) */}
      <section className="bg-card rounded-2xl border border-line p-4 space-y-3 shadow-[0_1px_6px_rgba(18,95,137,0.05)]">
        <h3 className="text-[14px] font-black text-accent-text tracking-tight flex items-center gap-2">
          <CalendarPlus className="w-4 h-4" />
          Calendar Reminders (.ics)
        </h3>
        <p className="text-[12.5px] text-ink-muted leading-snug">
          Import weekday readings (with direct ESV links) into Apple Calendar, Google Calendar, or
          Outlook — no account required.
        </p>

        <div className="flex flex-wrap gap-1.5">
          {TIME_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setCalTime(opt.value)}
              className={`px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold border transition-all active:scale-95 ${
                calTime === opt.value
                  ? 'bg-chip-done border-chip-done text-white'
                  : 'bg-card-subtle border-line text-ink-soft'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 pt-1 text-[12.5px] font-medium text-ink-soft">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={calOnlyUnread}
              onChange={(e) => setCalOnlyUnread(e.target.checked)}
              className="accent-trinity-blue w-4 h-4"
            />
            Unread days only
          </label>
          {calTime !== 'all-day' && (
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={calAlarm}
                onChange={(e) => setCalAlarm(e.target.checked)}
                className="accent-trinity-blue w-4 h-4"
              />
              Include alert notification
            </label>
          )}
        </div>

        {calMessage && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-semibold bg-blue-wash text-accent-text">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{calMessage}</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="w-full h-10 rounded-xl bg-chip-done text-white text-[13px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
        >
          <CalendarPlus className="w-4 h-4" />
          Download Calendar File (.ics)
        </button>
      </section>

      {/* Backup & Data Management */}
      <section className="bg-card rounded-2xl border border-line p-4 space-y-3 shadow-[0_1px_6px_rgba(18,95,137,0.05)]">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[14px] font-black text-accent-text tracking-tight">
            Backup &amp; Progress Data
          </h3>
          <span className="text-[11px] font-bold text-ink-muted tabular-nums">
            {totalRead}/{totalChapters} ch.
            {notesCount > 0 ? ` · ${notesCount} note${notesCount === 1 ? '' : 's'}` : ''}
          </span>
        </div>

        <p className="text-[12.5px] text-ink-muted leading-snug">
          Everything (read chapters, notes, memory verses, streaks &amp; settings) is saved
          automatically on this device. Export a backup before switching phones.
        </p>

        {feedback && (
          <div
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-[12.5px] font-semibold ${
              feedback.type === 'ok'
                ? 'bg-blue-wash text-accent-text'
                : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300'
            }`}
          >
            {feedback.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="h-10 rounded-xl bg-chip-done text-white text-[12.5px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
          >
            <Download className="w-4 h-4" />
            Export Backup
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-10 rounded-xl border border-line-strong text-ink text-[12.5px] font-bold flex items-center justify-center gap-1.5 hover:bg-card-subtle active:scale-[0.98] transition-all"
          >
            <Upload className="w-4 h-4" />
            Import Backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <div className="pt-2 border-t border-line">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              disabled={totalRead === 0}
              className="w-full h-9 rounded-xl text-[12px] font-bold text-[#a04040] dark:text-[#f08a8a] hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-35 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset all reading progress
            </button>
          ) : (
            <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl p-3 space-y-2">
              <p className="text-[12.5px] font-semibold text-red-900 dark:text-red-200 text-center">
                Clear all {totalRead} read chapters? (Notes stay safe; you can undo right after.)
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 h-9 rounded-lg bg-card border border-red-200 dark:border-red-900 text-[12px] font-bold text-ink-soft"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    setFeedback({ type: 'ok', text: 'All progress cleared.' });
                  }}
                  className="flex-1 h-9 rounded-lg bg-red-600 text-white text-[12px] font-bold"
                >
                  Yes, Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
