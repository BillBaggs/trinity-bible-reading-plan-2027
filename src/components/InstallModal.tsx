import React, { useEffect, useState } from 'react';
import {
  X,
  Download,
  Share,
  MoreVertical,
  PlusSquare,
  CheckCircle2,
  Copy,
  Check,
  WifiOff,
  Smartphone,
  ExternalLink,
} from 'lucide-react';
import { InstallPlatform } from '../hooks/useInstallPrompt';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: InstallPlatform;
  isInAppBrowser: boolean;
  isInstalled: boolean;
  canNativePrompt: boolean;
  offlineReady: boolean;
  onNativeInstall: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
}

interface StepInfo {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  detail: string;
}

function getStepsForPlatform(platform: InstallPlatform): { heading: string; steps: StepInfo[] } {
  switch (platform) {
    case 'ios-safari':
      return {
        heading: 'Add to iPhone / iPad Home Screen',
        steps: [
          {
            icon: Share,
            title: 'Tap the Share button',
            detail: 'Look for the square-with-arrow icon at the bottom (or top on iPad) of Safari.',
          },
          {
            icon: PlusSquare,
            title: 'Scroll down & tap “Add to Home Screen”',
            detail: 'You may need to swipe up slightly in the Share sheet to see it.',
          },
          {
            icon: CheckCircle2,
            title: 'Tap “Add” in the top-right corner',
            detail: 'The Trinity icon will appear on your Home Screen and work offline anytime.',
          },
        ],
      };
    case 'ios-other':
      return {
        heading: 'Add to iPhone / iPad Home Screen',
        steps: [
          {
            icon: Share,
            title: 'Tap the Share button',
            detail: 'Usually in the address bar or browser menu (or open this link in Safari).',
          },
          {
            icon: PlusSquare,
            title: 'Tap “Add to Home Screen”',
            detail: 'If your browser doesn’t show it, copy the link below and open it in Safari.',
          },
          {
            icon: CheckCircle2,
            title: 'Tap “Add”',
            detail: 'Launch it from your Home Screen for full-screen, offline reading.',
          },
        ],
      };
    case 'android-duckduckgo':
      return {
        heading: 'Add to Android Home Screen (DuckDuckGo)',
        steps: [
          {
            icon: MoreVertical,
            title: 'Tap the ⋮ Menu button',
            detail: 'It’s at the bottom-right (or top-right) of the DuckDuckGo address bar.',
          },
          {
            icon: PlusSquare,
            title: 'Tap “Add to Home Screen”',
            detail: 'If you don’t see it, copy the link below and open it in Chrome for 1-tap install.',
          },
          {
            icon: CheckCircle2,
            title: 'Confirm “Add”',
            detail: 'The Trinity icon opens full-screen and saves readings for offline use.',
          },
        ],
      };
    case 'android-firefox':
      return {
        heading: 'Add to Android Home Screen (Firefox)',
        steps: [
          {
            icon: MoreVertical,
            title: 'Tap the ⋮ Menu button',
            detail: 'Located next to the Firefox address bar.',
          },
          {
            icon: PlusSquare,
            title: 'Tap “Install” or “Add to Home screen”',
            detail: 'Firefox will pin the Trinity Reading Plan app right to your phone.',
          },
          {
            icon: CheckCircle2,
            title: 'Open from your Home Screen',
            detail: 'Works full-screen and keeps your readings saved offline.',
          },
        ],
      };
    case 'android-chrome':
    case 'android-other':
      return {
        heading: 'Install on Android',
        steps: [
          {
            icon: MoreVertical,
            title: 'Tap the ⋮ Menu button',
            detail: 'In the top-right corner of Chrome or your browser.',
          },
          {
            icon: Download,
            title: 'Tap “Install app” or “Add to Home screen”',
            detail: 'Confirm when your phone asks to install Trinity Plan.',
          },
          {
            icon: CheckCircle2,
            title: 'Open from your Home Screen',
            detail: 'Works like a native app and stays available offline.',
          },
        ],
      };
    case 'desktop-safari':
      return {
        heading: 'Save on Mac (Safari)',
        steps: [
          {
            icon: Share,
            title: 'Click File → Add to Dock…',
            detail: 'Or click the Share icon in Safari’s toolbar and choose “Add to Dock”.',
          },
          {
            icon: CheckCircle2,
            title: 'Click “Add”',
            detail: 'Trinity Plan opens in its own app window with offline support.',
          },
        ],
      };
    default:
      return {
        heading: 'Install Trinity Bible Plan',
        steps: [
          {
            icon: Download,
            title: 'Click the Install icon in your address bar',
            detail: 'In Chrome or Edge, look for the monitor-with-arrow icon on the right side.',
          },
          {
            icon: Smartphone,
            title: 'On a phone? Open this link on Safari or Chrome',
            detail: 'Then tap Share → Add to Home Screen (iPhone) or ⋮ → Install app (Android).',
          },
          {
            icon: CheckCircle2,
            title: 'Ready offline',
            detail: 'All 52 weeks, fonts, and checkmarks stay saved on your device.',
          },
        ],
      };
  }
}

export const InstallModal: React.FC<InstallModalProps> = ({
  isOpen,
  onClose,
  platform,
  isInAppBrowser,
  isInstalled,
  canNativePrompt,
  offlineReady,
  onNativeInstall,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { heading, steps } = getStepsForPlatform(platform);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleNativeClick = async () => {
    const outcome = await onNativeInstall();
    if (outcome === 'accepted') {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Save app for offline use"
    >
      <div
        className="w-full max-w-md max-h-[88dvh] bg-card rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-sheet-up border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-header-bg text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Download className="w-5 h-5 text-trinity-gold shrink-0" />
            <div className="min-w-0">
              <h2 className="text-[16px] font-black tracking-tight leading-tight">
                Save for Offline Use
              </h2>
              <p className="font-serif-italic text-[12px] text-white/85 leading-tight">
                Install on your phone — no app store needed
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install instructions"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 space-y-3.5 pb-safe">
          {isInstalled ? (
            <div className="py-6 text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-trinity-gold text-[#1A1D21] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-[15px] font-bold text-ink">Already installed on this device!</p>
              <p className="text-[12.5px] text-ink-muted">
                All 52 weeks, fonts, and your progress stay saved offline.
              </p>
            </div>
          ) : (
            <>
              {/* One-tap native install button whenever the browser supports it */}
              {canNativePrompt && (
                <button
                  type="button"
                  onClick={handleNativeClick}
                  className="w-full h-12 rounded-xl bg-chip-done text-white text-[14.5px] font-extrabold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all"
                >
                  <Download className="w-5 h-5" />
                  Install App Now (1 Tap)
                </button>
              )}

              {/* In-app browser warning (Slack, iMessage, Facebook, etc.) */}
              {isInAppBrowser && (
                <div className="rounded-xl bg-gold-wash border border-trinity-gold p-3 text-[12.5px] text-gold-text flex items-start gap-2.5">
                  <ExternalLink className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Opened inside another app</p>
                    <p className="mt-0.5 opacity-90">
                      Copy this link and open it in <strong>Safari</strong> (iPhone) or{' '}
                      <strong>Chrome</strong> (Android) to install it properly.
                    </p>
                  </div>
                </div>
              )}

              {/* Offline status pill */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-wash text-accent-text text-[12px] font-semibold">
                <WifiOff className="w-4 h-4 shrink-0" />
                <span>
                  {offlineReady
                    ? 'Offline readings are already cached on this browser — adding it to your Home Screen keeps it one tap away!'
                    : 'Adding to your Home Screen downloads all 52 weeks & fonts for full offline use.'}
                </span>
              </div>

              {/* Tailored 1-2-3 steps */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  {canNativePrompt ? 'Or install manually' : heading}
                </p>
                <ol className="space-y-2">
                  {steps.map((step, i) => {
                    const Icon = step.icon;
                    return (
                      <li
                        key={step.title}
                        className="flex items-start gap-3 p-3 rounded-xl bg-card-subtle border border-line"
                      >
                        <div className="w-7 h-7 rounded-lg bg-chip-done text-white text-[12px] font-black flex items-center justify-center shrink-0">
                          {i + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 text-[13px] font-bold text-ink leading-tight">
                            <Icon className="w-3.5 h-3.5 text-accent-text shrink-0" />
                            <span>{step.title}</span>
                          </div>
                          <p className="text-[12px] text-ink-muted mt-0.5 leading-snug">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* iPhone storage heads-up */}
              {(platform === 'ios-safari' || platform === 'ios-other') && (
                <p className="text-[11.5px] font-serif-italic text-ink-muted text-center px-2">
                  Tip: Add to your Home Screen first before checking off many days — iPhone gives the
                  Home Screen icon its own separate progress.
                </p>
              )}

              {/* Copy link fallback (great for Slack / DuckDuckGo -> Chrome / Safari) */}
              <button
                type="button"
                onClick={handleCopy}
                className="w-full h-10 rounded-xl border border-line-strong text-ink text-[12.5px] font-bold flex items-center justify-center gap-1.5 hover:bg-card-subtle active:scale-[0.98] transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-accent-text" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Link copied!' : 'Copy link to open in Safari / Chrome'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
