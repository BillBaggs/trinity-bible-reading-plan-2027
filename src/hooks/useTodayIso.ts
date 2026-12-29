import { useState, useEffect } from 'react';
import { getTodayIso } from '../utils/dateUtils';

/**
 * Returns today's local YYYY-MM-DD date string and automatically refreshes
 * when the app returns from background (visibilitychange / focus) or crosses midnight.
 */
export function useTodayIso(): string {
  const [todayIso, setTodayIso] = useState<string>(() => getTodayIso());

  useEffect(() => {
    const sync = () => {
      const next = getTodayIso();
      setTodayIso((prev) => (prev === next ? prev : next));
    };

    const onVisibility = () => {
      if (document.visibilityState === 'visible') sync();
    };

    // Check shortly after local midnight if left open overnight
    const now = new Date();
    const msUntilMidnight =
      new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5).getTime() -
      now.getTime();
    const midnightTimer = window.setTimeout(sync, Math.min(msUntilMidnight, 24 * 60 * 60 * 1000));

    window.addEventListener('focus', sync);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(midnightTimer);
      window.removeEventListener('focus', sync);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [todayIso]);

  return todayIso;
}
