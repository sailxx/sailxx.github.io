'use client';

import { useEffect, useRef } from 'react';
import { createMatrixScene } from '@/lib/matrix-art';

export function MatrixScene() {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = frame.current;
    const surface = canvas.current;
    const pen = surface?.getContext('2d', { alpha: false });
    if (!container || !surface || !pen) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let draw: ReturnType<typeof createMatrixScene> | undefined;
    let playing = true;
    const visibilityThreshold = 0.05;
    const bounds = container.getBoundingClientRect();
    let visible = Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0) >= bounds.height * visibilityThreshold;
    let animation = 0;
    let elapsed = 0.12;
    let previous = 0;
    let lastPaint = 0;
    const paint = () => draw?.(elapsed, preference.matches);

    function tick(now: number) {
      const delta = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
      elapsed += delta;
      previous = now;
      if (!preference.matches || now - lastPaint >= 42) {
        paint();
        lastPaint = now;
      }
      animation = requestAnimationFrame(tick);
    }

    const updatePlayback = () => {
      const running = visible && !document.hidden && playing;
      if (running && !animation) animation = requestAnimationFrame(tick);
      if (!running && animation) {
        cancelAnimationFrame(animation);
        animation = 0;
        previous = 0;
      }
    };

    const resize = () => {
      const { clientWidth, clientHeight } = surface;
      if (!clientWidth || !clientHeight) return;
      const scale = Math.min(window.devicePixelRatio || 1, 1.65, Math.sqrt(2_100_000 / (clientWidth * clientHeight)));
      const width = Math.round(clientWidth * scale);
      const height = Math.round(clientHeight * scale);
      if (draw && surface.width === width && surface.height === height) return;
      surface.width = width;
      surface.height = height;
      draw = createMatrixScene(pen, width, height);
      paint();
    };
    const setPlayback = (event: Event) => {
      if (!(event instanceof CustomEvent) || typeof event.detail !== 'boolean') return;
      playing = event.detail;
      updatePlayback();
    };

    resize();
    updatePlayback();
    container.dataset.ready = '';
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= visibilityThreshold;
      updatePlayback();
    }, { threshold: visibilityThreshold });
    observer.observe(container);
    window.addEventListener('matrix:playback', setPlayback);
    preference.addEventListener('change', paint);
    document.addEventListener('visibilitychange', updatePlayback);

    return () => {
      cancelAnimationFrame(animation);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('matrix:playback', setPlayback);
      preference.removeEventListener('change', paint);
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, []);

  return <div ref={frame} className="matrix-scene">
    <span className="matrix-fallback" aria-hidden="true">&gt;_</span>
    <canvas ref={canvas} className="matrix-canvas" width={900} height={540} aria-hidden="true" />
  </div>;
}
