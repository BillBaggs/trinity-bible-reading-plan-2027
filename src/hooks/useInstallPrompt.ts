import { useState, useEffect, useCallback } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export type InstallPlatform =
  | 'ios-safari'
  | 'ios-other'
  | 'android-chrome'
  | 'android-duckduckgo'
  | 'android-firefox'
  | 'android-other'
  | 'desktop-safari'
  | 'desktop-other';

const DISMISSED_KEY = 'trinity-bible-plan-2027:install-dismissed';

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const iosStandalone = Boolean((window.navigator as { standalone?: boolean }).standalone);
  const displayModeStandalone = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
  return iosStandalone || displayModeStandalone;
}

function detectPlatform(): { platform: InstallPlatform; isInAppBrowser: boolean } {
  if (typeof navigator === 'undefined') {
    return { platform: 'desktop-other', isInAppBrowser: false };
  }
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isInAppBrowser = /Slack|FBAN|FBAV|Instagram|Line\/|MicroMessenger|Twitter|LinkedInApp/i.test(ua);

  if (isIOS) {
    const isOther = /CriOS|FxiOS|EdgiOS|DDG|DuckDuckGo|OPiOS/i.test(ua);
    return { platform: isOther ? 'ios-other' : 'ios-safari', isInAppBrowser };
  }
  if (isAndroid) {
    if (/DuckDuckGo|DDG/i.test(ua)) return { platform: 'android-duckduckgo', isInAppBrowser };
    if (/Firefox/i.test(ua)) return { platform: 'android-firefox', isInAppBrowser };
    if (/Chrome|EdgA|SamsungBrowser/i.test(ua)) return { platform: 'android-chrome', isInAppBrowser };
    return { platform: 'android-other', isInAppBrowser };
  }
  const isMacSafari = /Safari/i.test(ua) && !/Chrome|Chromium|Edg|Firefox|OPR/i.test(ua);
  return { platform: isMacSafari ? 'desktop-safari' : 'desktop-other', isInAppBrowser };
}

export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(detectStandalone);
  const [offlineReady, setOfflineReady] = useState<boolean>(false);
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [{ platform, isInAppBrowser }] = useState(detectPlatform);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    // Check display-mode changes (e.g., user just installed)
    const mq = window.matchMedia?.('(display-mode: standalone)');
    const onMqChange = (ev: MediaQueryListEvent) => {
      if (ev.matches) setIsInstalled(true);
    };
    mq?.addEventListener('change', onMqChange);

    // Check offline service worker readiness
    if ('serviceWorker' in navigator) {
      if (navigator.serviceWorker.controller) {
        setOfflineReady(true);
      }
      navigator.serviceWorker.ready
        .then(() => setOfflineReady(true))
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
      mq?.removeEventListener('change', onMqChange);
    };
  }, []);

  const triggerNativeInstall = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredPrompt) return 'unavailable';
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
      }
      return choice.outcome;
    } catch {
      setDeferredPrompt(null);
      return 'unavailable';
    }
  }, [deferredPrompt]);

  const dismissBanner = useCallback(() => {
    setBannerDismissed(true);
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // ignore
    }
  }, []);

  return {
    canNativePrompt: Boolean(deferredPrompt),
    isInstalled,
    offlineReady,
    bannerDismissed,
    platform,
    isInAppBrowser,
    triggerNativeInstall,
    dismissBanner,
  };
}
