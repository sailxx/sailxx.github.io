'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';

export function NavigationFade() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const restoring = useRef(false);

  useEffect(() => {
    const onPopState = () => { restoring.current = location.pathname !== previous.current; };
    window.addEventListener('popstate', onPopState, true);
    return () => window.removeEventListener('popstate', onPopState, true);
  }, []);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const fallback = restoring.current || typeof document.startViewTransition !== 'function';
    restoring.current = false;
    if (!fallback) return;
    if (CSS.supports('selector(:active-view-transition)') && document.documentElement.matches(':active-view-transition')) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const page = document.getElementById('main');
    const animation = page?.animate([{ opacity: 0.58 }, { opacity: 1 }], {
      duration: reduced ? 150 : 220,
      easing: getComputedStyle(document.documentElement).getPropertyValue('--ease-out').trim(),
    });
    return () => animation?.cancel();
  }, [pathname]);

  return null;
}
