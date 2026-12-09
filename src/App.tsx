/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArtifactView } from './components/ArtifactView';
import { ConnectionsView } from './components/ConnectionsView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { OverviewView } from './components/OverviewView';
import { PositionalityView } from './components/PositionalityView';
import { TopBar } from './components/TopBar';
import { WorksCitedView } from './components/WorksCitedView';
import type { ViewId } from './data/content';

const VALID_VIEWS: ViewId[] = [
  'overview',
  'positionality',
  'ok-computer',
  'connections',
  'works-cited',
];

const VISITED_STORAGE_KEY = 'essence_cce110_visited_views';

function getViewFromHash(): ViewId {
  try {
    const hash = window.location.hash.replace(/^#/, '') as ViewId;
    return VALID_VIEWS.includes(hash) ? hash : 'overview';
  } catch {
    return 'overview';
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(() => getViewFromHash());
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [visitedViews, setVisitedViews] = useState<ViewId[]>(() => {
    try {
      const raw = window.localStorage.getItem(VISITED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter((v): v is ViewId => VALID_VIEWS.includes(v));
        }
      }
    } catch {
      // Ignore storage errors
    }
    return ['overview'];
  });

  const hasMountedRef = useRef(false);

  const scrollToTopSmooth = useCallback(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    } catch {
      window.scrollTo(0, 0);
    }
  }, []);

  const navigate = useCallback(
    (view: ViewId) => {
      if (view === activeView) {
        scrollToTopSmooth();
        return;
      }
      setActiveView(view);
      try {
        if (window.location.hash !== `#${view}`) {
          window.history.pushState(null, '', `#${view}`);
        }
      } catch {
        try {
          window.location.hash = view;
        } catch {
          // Ignore history/hash restrictions inside sandboxed iframes
        }
      }
    },
    [activeView, scrollToTopSmooth]
  );

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const rafId = window.requestAnimationFrame(() => {
      scrollToTopSmooth();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [activeView, scrollToTopSmooth]);

  useEffect(() => {
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
    } catch {
      // Ignore history restrictions inside sandboxed iframes
    }
  }, []);

  useEffect(() => {
    setVisitedViews((prev) => {
      if (prev.includes(activeView)) return prev;
      const next = [...prev, activeView];
      try {
        window.localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, [activeView]);

  useEffect(() => {
    const syncViewFromLocation = () => {
      setActiveView(getViewFromHash());
    };
    window.addEventListener('hashchange', syncViewFromLocation);
    window.addEventListener('popstate', syncViewFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncViewFromLocation);
      window.removeEventListener('popstate', syncViewFromLocation);
    };
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(scrollTop / docHeight);
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [activeView]);

  return (
    <div className="min-h-screen flex flex-col bg-[#101214] text-[#ECEAE4]">
      <TopBar
        activeView={activeView}
        onNavigate={navigate}
        scrollProgress={scrollProgress}
      />

      <main className="flex-1">
        <ErrorBoundary onReset={() => navigate('overview')}>
          {activeView === 'overview' && (
            <OverviewView onNavigate={navigate} visitedViews={visitedViews} />
          )}
          {activeView === 'positionality' && (
            <PositionalityView onNavigate={navigate} />
          )}
          {activeView === 'ok-computer' && <ArtifactView onNavigate={navigate} />}
          {activeView === 'connections' && (
            <ConnectionsView onNavigate={navigate} />
          )}
          {activeView === 'works-cited' && <WorksCitedView />}
        </ErrorBoundary>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
