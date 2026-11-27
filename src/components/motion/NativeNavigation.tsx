import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { usePageExperience } from '@/providers/PageExperience';

function DevelopmentFps() {
  const output = useRef<HTMLOutputElement>(null);
  useEffect(() => {
    let frame = 0, frames = 0, start = performance.now();
    const tick = (time: number) => {
      frames += 1;
      if (time - start >= 500) {
        if (output.current) output.current.textContent = `${Math.round(frames * 1000 / (time - start))} FPS`;
        frames = 0; start = time;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <output ref={output} className="dev-fps" aria-label="Development frame rate" />;
}

export function NativeNavigation() {
  const reduced = useReducedMotion();
  const { introDone } = usePageExperience();
  const [fps, setFps] = useState(false);
  useEffect(() => {
    if (import.meta.env.DEV) setFps(new URLSearchParams(location.search).get('fps') === '1');
    const header = document.querySelector<HTMLElement>('.site-header');
    const measure = () => {
      const height = header?.getBoundingClientRect().height ?? 116;
      document.documentElement.style.setProperty('--header-height', `${Math.ceil(height) + 16}px`);
    };
    const observer = new ResizeObserver(measure);
    if (header) observer.observe(header);
    measure();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const scroll = (hash: string) => {
      let id: string;
      try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;
      // Let a closing menu restore body overflow before native scrolling starts.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
        if (id === 'main-content') {
          target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true });
        }
      }));
    };
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      const hash = anchor?.getAttribute('href');
      if (!hash || hash === '#' || !document.getElementById(hash.slice(1))) return;
      event.preventDefault();
      history.pushState({ __hashScrollIntoViewOptions: false }, '', hash);
      scroll(hash);
    };
    const restore = () => { if (location.hash) scroll(location.hash); };
    document.addEventListener('click', click);
    window.addEventListener('popstate', restore);
    if (introDone && location.hash) scroll(location.hash);
    return () => { document.removeEventListener('click', click); window.removeEventListener('popstate', restore); };
  }, [reduced, introDone]);
  return import.meta.env.DEV && fps ? <DevelopmentFps /> : null;
}