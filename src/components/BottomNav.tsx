import React from 'react';
import { CalendarCheck2, BarChart3, Info } from 'lucide-react';

export type AppTab = 'weekly' | 'overview' | 'info';

interface BottomNavProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  totalPercent: number;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'weekly', label: 'Weekly', icon: CalendarCheck2 },
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'info', label: 'Plan Info', icon: Info },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab, totalPercent }) => {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 inset-x-0 z-40 bg-card border-t border-line shadow-[0_-4px_20px_rgba(18,95,137,0.06)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.35)] pb-safe"
    >
      <div className="max-w-lg mx-auto grid grid-cols-3 h-[50px]">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 ${
                active ? 'text-accent-text' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute -top-[1px] w-10 h-[2.5px] rounded-b-full transition-all duration-200 ${
                  active ? 'bg-trinity-gold opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                }`}
              />
              <span className="relative">
                <Icon className={`w-[19px] h-[19px] ${active ? 'stroke-[2.5]' : 'stroke-[1.9]'}`} />
                {id === 'overview' && Math.round(totalPercent) >= 1 && !active && (
                  <span className="absolute -top-1 -right-2.5 px-1 rounded-full bg-chip-done text-white text-[8px] font-bold leading-[13px] tabular-nums">
                    {Math.round(totalPercent)}%
                  </span>
                )}
              </span>
              <span className={`text-[10px] leading-tight ${active ? 'font-bold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
