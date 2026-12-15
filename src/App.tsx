import React, { useEffect, useState } from 'react';
import {
  ROUTE_MAP,
  NOT_FOUND_META,
  normalizePathname,
  type RouteConfig,
  type RoutePath,
} from './data/routes';
import {
  parseDiceNotation,
  expressionToTrayState,
  type RollMode,
  type RollResult,
} from './lib/diceEngine';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { DiceRoller } from './components/DiceRoller';
import { HistoryPanel } from './components/HistoryPanel';
import { SeoContent } from './components/SeoContent';
import { NotFoundPage } from './components/NotFoundPage';

const HISTORY_STORAGE_KEY = 'tabletop-dice:history:v1';
const SOUND_STORAGE_KEY = 'tabletop-dice:sound:v1';
const MAX_HISTORY_ITEMS = 50;

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath !== undefined) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') return normalizePathname(window.location.pathname);
    return '/';
  });

  const activeRoute: RouteConfig | undefined = ROUTE_MAP[currentPath];

  const [notation, setNotation] = useState<string>(() => activeRoute?.initialNotation ?? '1d20');
  const [mode, setMode] = useState<RollMode>(() => activeRoute?.initialMode ?? 'normal');
  const [lastResult, setLastResult] = useState<RollResult | null>(null);
  const [history, setHistory] = useState<RollResult[]>([]);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [linkCopied, setLinkCopied] = useState<boolean>(false);

  // Hydrate persisted history, sound preference, and URL ?roll= query on mount
  useEffect(() => {
    try {
      const savedHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory) as RollResult[];
        if (Array.isArray(parsed)) {
          setHistory(parsed.slice(0, MAX_HISTORY_ITEMS));
        }
      }
      const savedSound = window.localStorage.getItem(SOUND_STORAGE_KEY);
      if (savedSound === 'true') {
        setSoundEnabled(true);
      }
    } catch {
      // Ignore storage errors
    }

    const params = new URLSearchParams(window.location.search);
    const rollParam = params.get('roll');
    if (rollParam) {
      const parsed = parseDiceNotation(rollParam);
      if (parsed.ok) {
        const tray = expressionToTrayState(parsed.value);
        setNotation(rollParam.trim());
        setMode(tray.mode);
      }
    }
  }, []);

  // Listen to browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      setCurrentPath(nextPath);
      const nextRoute = ROUTE_MAP[nextPath];
      const params = new URLSearchParams(window.location.search);
      const rollParam = params.get('roll');

      if (rollParam) {
        const parsed = parseDiceNotation(rollParam);
        if (parsed.ok) {
          const tray = expressionToTrayState(parsed.value);
          setNotation(rollParam.trim());
          setMode(tray.mode);
          document.title = nextRoute ? nextRoute.title : NOT_FOUND_META.title;
          return;
        }
      }

      if (nextRoute) {
        setNotation(nextRoute.initialNotation);
        setMode(nextRoute.initialMode);
        document.title = nextRoute.title;
      } else {
        document.title = NOT_FOUND_META.title;
      }
      setLastResult(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (targetPath: RoutePath) => {
    const normalized = normalizePathname(targetPath);
    if (normalized === currentPath && !window.location.search) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const nextRoute = ROUTE_MAP[normalized];
    window.history.pushState({}, '', normalized);
    setCurrentPath(normalized);
    if (nextRoute) {
      setNotation(nextRoute.initialNotation);
      setMode(nextRoute.initialMode);
      document.title = nextRoute.title;
    } else {
      document.title = NOT_FOUND_META.title;
    }
    setLastResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNotationChange = (nextNotation: string, nextMode: RollMode) => {
    setNotation(nextNotation);
    setMode(nextMode);
  };

  const handleRollComplete = (result: RollResult) => {
    setLastResult(result);
    setHistory((prev) => {
      const updated = [result, ...prev].slice(0, MAX_HISTORY_ITEMS);
      try {
        window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const getShareableExpression = (): string => {
    const trimmed = notation.trim();
    if (!trimmed) return activeRoute?.initialNotation ?? '1d20';
    const parsed = parseDiceNotation(trimmed);
    if (!parsed.ok) return activeRoute?.initialNotation ?? '1d20';

    const diceTerms = parsed.value.terms.filter((t) => t.type === 'dice');
    const isSingleD20 =
      diceTerms.length === 1 &&
      diceTerms[0].count === 1 &&
      diceTerms[0].sides === 20 &&
      diceTerms[0].sign === 1 &&
      !diceTerms[0].keepHighest &&
      !diceTerms[0].keepLowest;

    if (isSingleD20 && mode === 'advantage') {
      const mod = parsed.value.totalModifier;
      return mod > 0 ? `2d20kh1+${mod}` : mod < 0 ? `2d20kh1${mod}` : '2d20kh1';
    }
    if (isSingleD20 && mode === 'disadvantage') {
      const mod = parsed.value.totalModifier;
      return mod > 0 ? `2d20kl1+${mod}` : mod < 0 ? `2d20kl1${mod}` : '2d20kl1';
    }
    return parsed.value.normalized;
  };

  const handleCopyLink = async () => {
    if (typeof window === 'undefined') return;
    const expr = getShareableExpression();
    const targetUrl = `${window.location.origin}${currentPath}?roll=${encodeURIComponent(expr)}`;
    window.history.replaceState({}, '', `${currentPath}?roll=${encodeURIComponent(expr)}`);

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(targetUrl);
      }
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1800);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1B18]">
      <Header
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onCopyLink={handleCopyLink}
        linkCopied={linkCopied}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeRoute ? (
          <>
            <div className="mb-7 max-w-3xl">
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1B18] [text-wrap:balance]">
                {activeRoute.h1}
              </h1>
              <p className="mt-2.5 text-base leading-relaxed text-[#57534E]">
                {activeRoute.intro}
              </p>
            </div>

            <DiceRoller
              notation={notation}
              mode={mode}
              onNotationChange={handleNotationChange}
              onRollComplete={handleRollComplete}
              lastResult={lastResult}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
            />

            <HistoryPanel history={history} onClearHistory={handleClearHistory} />

            <SeoContent route={activeRoute} onNavigate={handleNavigate} />
          </>
        ) : (
          <NotFoundPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer currentPath={currentPath} onNavigate={handleNavigate} />
    </div>
  );
}
