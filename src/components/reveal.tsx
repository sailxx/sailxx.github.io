'use client';

import { useEffect } from 'react';

export function ScrollReveals() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;

    const active = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (preference.matches || target.contains(document.activeElement)) continue;

        const reveal = target.getAttribute('data-reveal');
        const image = reveal === 'image';
        const animation = target.animate([
          { opacity: 0.48, transform: image ? 'scale(.975)' : 'translateY(18px)' },
          { opacity: 1, transform: 'none' },
        ], {
          duration: image ? 620 : 530,
          delay: image ? 85 : Math.min(Number(reveal) || 0, 3) * 55,
          easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
          fill: 'backwards',
        });
        active.set(target, animation);
        const clear = () => active.delete(target);
        animation.finished.then(clear, clear);
      }
    }, { threshold: 0.08 });

    document.querySelectorAll('[data-reveal]').forEach(element => {
      if (element.getClientRects().length && element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    });

    const cancelAnimations = () => active.forEach(animation => animation.cancel());
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest('[data-reveal]');
      if (target) active.get(target)?.cancel();
    };
    const onPreferenceChange = () => { if (preference.matches) cancelAnimations(); };
    document.addEventListener('focusin', onFocus);
    preference.addEventListener('change', onPreferenceChange);

    return () => {
      observer.disconnect();
      cancelAnimations();
      document.removeEventListener('focusin', onFocus);
      preference.removeEventListener('change', onPreferenceChange);
    };
  }, []);

  return null;
}
