import { describe, it, expect } from 'vitest';
import { lockBodyScroll } from '@/lib/body-lock';

describe('native page scroll locks', () => {
  it('keeps body locked until both intro and menu release their locks', () => {
    document.body.style.overflow = 'clip';
    const intro = lockBodyScroll();
    const menu = lockBodyScroll();
    intro();
    expect(document.body.style.overflow).toBe('hidden');
    menu();
    expect(document.body.style.overflow).toBe('clip');
    document.body.style.overflow = '';
  });
  it('restores native scrolling when a lock is released twice', () => {
    document.body.style.overflow = '';
    const release = lockBodyScroll();
    release(); release();
    const next = lockBodyScroll();
    expect(document.body.style.overflow).toBe('hidden');
    next();
    expect(document.body.style.overflow).toBe('');
  });
});