import React, { useEffect } from 'react';
import { X, Sun, Moon, Monitor, Type } from 'lucide-react';
import { AppSettings, ThemeMode, TextSize } from '../hooks/useReadingProgress';

interface AppearanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
}

const THEME_OPTIONS: { id: ThemeMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'Auto', icon: Monitor },
];

const SIZE_OPTIONS: { id: TextSize; label: string; sampleClass: string }[] = [
  { id: 'standard', label: 'Standard', sampleClass: 'text-[14px]' },
  { id: 'large', label: 'Large', sampleClass: 'text-[17px]' },
];

export const AppearanceModal: React.FC<AppearanceModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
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
      aria-label="Appearance settings"
    >
      <div
        className="w-full max-w-sm bg-card rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden animate-sheet-up border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-header-bg text-white">
          <h2 className="text-[16px] font-black tracking-tight flex items-center gap-2">
            <Type className="w-4 h-4 text-trinity-gold" />
            Display Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close display settings"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 pb-safe">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-2.5">
              Theme
            </p>
            <div className="grid grid-cols-3 gap-2">
              {THEME_OPTIONS.map(({ id, label, icon: Icon }) => {
                const active = settings.theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onUpdateSettings({ theme: id })}
                    aria-pressed={active}
                    className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border text-[12.5px] font-bold transition-all active:scale-95 ${
                      active
                        ? 'bg-trinity-blue border-trinity-blue text-white shadow-xs'
                        : 'bg-card-subtle border-line text-ink-soft hover:border-trinity-blue/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-2.5">
              Text Size
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SIZE_OPTIONS.map(({ id, label, sampleClass }) => {
                const active = settings.textSize === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onUpdateSettings({ textSize: id })}
                    aria-pressed={active}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border font-bold transition-all active:scale-95 ${
                      active
                        ? 'bg-trinity-blue border-trinity-blue text-white shadow-xs'
                        : 'bg-card-subtle border-line text-ink-soft hover:border-trinity-blue/50'
                    }`}
                  >
                    <span className={`${sampleClass} font-black leading-none`}>Aa</span>
                    <span className="text-[13px]">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="font-serif-italic text-[12.5px] text-ink-muted text-center">
            Scripture links open directly in the ESV translation on esv.org.
          </p>
        </div>
      </div>
    </div>
  );
};
