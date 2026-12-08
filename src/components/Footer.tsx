import type { ViewId } from '../data/content';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#2A323D] bg-[#101214] mt-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-medium text-[#ECEAE4]">Essence</p>
          <p className="font-mono text-xs text-[#97A3B0]">
            Ayaan Hasan · CCE 110 · Eighth College, UC San Diego · Fall 2026
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#97A3B0]">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="hover:text-[#D4F833] transition-colors cursor-pointer"
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => onNavigate('positionality')}
            className="hover:text-[#D4F833] transition-colors cursor-pointer"
          >
            Positionality Remix
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ok-computer')}
            className="hover:text-[#D4F833] transition-colors cursor-pointer"
          >
            OK Computer
          </button>
          <button
            type="button"
            onClick={() => onNavigate('connections')}
            className="hover:text-[#D4F833] transition-colors cursor-pointer"
          >
            Connections
          </button>
          <button
            type="button"
            onClick={() => onNavigate('works-cited')}
            className="hover:text-[#D4F833] transition-colors cursor-pointer"
          >
            Works Cited
          </button>
        </nav>
      </div>
    </footer>
  );
}
