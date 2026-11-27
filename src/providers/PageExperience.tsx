import { createContext, useContext, useState, useCallback, useMemo, useLayoutEffect, type ReactNode } from 'react';
import { performanceMode } from '@/lib/performance';

const ExperienceContext = createContext({ introDone: false, finishIntro: () => {} });
export const usePageExperience = () => useContext(ExperienceContext);

// Coordinates the intro and tags device capability for CSS. It does not own scrolling.
export function PageExperience({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const finishIntro = useCallback(() => setIntroDone(true), []);
  const value = useMemo(() => ({ introDone, finishIntro }), [introDone, finishIntro]);
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fineQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const apply = () => {
      const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
      const mode = performanceMode({
        reduced: reducedQuery.matches,
        fine: fineQuery.matches,
        desktop: desktopQuery.matches,
        cores: navigator.hardwareConcurrency || 8,
        ...(nav.deviceMemory !== undefined ? { memory: nav.deviceMemory } : {}),
        ...(nav.connection?.saveData ? { saveData: true } : {}),
      });
      root.classList.toggle('performance-lite', mode.lite);
      root.classList.toggle('motion-rich', mode.smooth);
      root.classList.toggle('motion-cursor', mode.cursor);
    };
    apply();
    reducedQuery.addEventListener('change', apply);
    fineQuery.addEventListener('change', apply);
    desktopQuery.addEventListener('change', apply);
    return () => {
      reducedQuery.removeEventListener('change', apply);
      fineQuery.removeEventListener('change', apply);
      desktopQuery.removeEventListener('change', apply);
      root.classList.remove('performance-lite', 'motion-rich', 'motion-cursor');
    };
  }, []);
  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}