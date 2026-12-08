import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ViewId } from '../data/content';

interface TopBarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  scrollProgress: number;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'positionality', label: 'Positionality' },
  { id: 'ok-computer', label: 'OK Computer' },
  { id: 'connections', label: 'Connections' },
  { id: 'works-cited', label: 'Works Cited' },
];

export function TopBar({ activeView, onNavigate, scrollProgress }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelect = (view: ViewId) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#101214]/95 backdrop-blur-sm border-b border-[#2A323D]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="font-display text-xl font-semibold tracking-tight text-[#ECEAE4] hover:text-[#D4F833] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4F833] cursor-pointer"
        >
          Essence
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4F833] ${
                  isActive
                    ? 'text-[#ECEAE4]'
                    : 'text-[#97A3B0] hover:text-[#ECEAE4]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[2px] h-[2px] transition-opacity duration-150 ${
                    isActive ? 'bg-[#D4F833] opacity-100' : 'bg-[#9BB8CE] opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('ok-computer')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-[#D4F833] text-[#101214] rounded-sm hover:bg-[#e1ff5c] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECEAE4]"
          >
            Explore Lenses
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 text-[#ECEAE4] border border-[#2A323D] rounded-sm hover:border-[#9BB8CE] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading-depth progress hairline */}
      <div className="h-[2px] w-full bg-[#171B20]" aria-hidden="true">
        <div
          className="h-full bg-[#D4F833] origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${Math.min(Math.max(scrollProgress, 0), 1)})` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-[#2A323D] bg-[#14181D] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3 py-3 text-left text-sm font-medium rounded-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1E242B] text-[#D4F833]'
                      : 'text-[#ECEAE4] hover:bg-[#1A2027]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="font-mono text-xs text-[#D4F833]">Current</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('ok-computer')}
              className="mt-3 w-full py-3 px-4 text-sm font-semibold bg-[#D4F833] text-[#101214] rounded-sm hover:bg-[#e1ff5c] transition-colors cursor-pointer"
            >
              Explore Lenses
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
