import type { CSSProperties } from 'react';

// Run before paint. A deliberate refresh replays the sequence, even in a seen tab.
export const startReveal = `(() => {
  if (location.hash || scrollY || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation?.type === 'back_forward') return;
  try {
    const key = 'readme:seen';
    if (navigation?.type === 'navigate' && sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    // Storage is optional. A blocked write shouldn't disable the animation.
  }

  const controller = new AbortController();
  const finish = () => {
    document.documentElement.removeAttribute('data-stream');
    controller.abort();
  };
  const options = { signal: controller.signal, passive: true };
  for (const event of ['keydown', 'pointerdown', 'focusin', 'hashchange', 'pagehide']) {
    window.addEventListener(event, finish, options);
  }
  window.addEventListener('scroll', () => {
    if (scrollY > 0) finish();
  }, options);
  document.documentElement.setAttribute('data-stream', '');
  setTimeout(finish, 10000);
})();`;

export const rowTime = 55;

export function reveal(offset: number, duration: number) {
  return {
    'data-reveal': '',
    style: { '--offset': `${offset}ms`, '--hold': `${duration}ms` } as CSSProperties,
  };
}
