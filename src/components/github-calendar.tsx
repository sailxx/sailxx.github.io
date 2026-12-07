'use client';

import { useEffect, useId, useRef, useState } from 'react';
import snapshot from '@/content/github-activity-snapshot.json';

type Calendar = { total: number; days: { date: string; level: number; count: number }[] };

const formatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const intervalMs = 15 * 60 * 1000;

export function GitHubCalendar() {
  const region = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const ready = useRef(false);
  const id = useId();
  const [calendar, setCalendar] = useState<Calendar>(snapshot);
  const [live, setLive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_GITHUB_PAGES === 'true') return;
    const container = region.current;
    const controller = new AbortController();
    let timer: ReturnType<typeof setInterval> | undefined;

    async function refresh() {
      try {
        const response = await fetch('/api/github-activity', { signal: controller.signal });
        if (!response.ok) throw new Error('Calendar unavailable');
        const data = await response.json() as Calendar;
        if (!controller.signal.aborted) { setCalendar(data); setLive(true); setFailed(false); }
      } catch {
        if (!controller.signal.aborted) { setLive(false); setFailed(true); }
      }
    }

    function start() {
      void refresh();
      timer = setInterval(() => { if (!document.hidden) void refresh(); }, intervalMs);
    }

    let observer: IntersectionObserver | undefined;
    if (container && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer?.disconnect();
        start();
      }, { rootMargin: '350px' });
      observer.observe(container);
    } else start();

    return () => { observer?.disconnect(); clearInterval(timer); controller.abort(); };
  }, [attempt]);

  useEffect(() => {
    if (!viewport.current || ready.current) return;
    viewport.current.scrollLeft = viewport.current.scrollWidth;
    ready.current = true;
  }, [calendar]);

  const firstDay = new Date(calendar.days[0].date);
  const lastDay = formatter.format(new Date(calendar.days[calendar.days.length - 1].date));
  const offset = firstDay.getUTCDay();
  const weeks = Math.ceil((calendar.days.length + offset) / 7);

  return <div ref={region} className="calendar-panel">
      <p className="calendar-total"><strong>{calendar.total.toLocaleString('en-US')}</strong> contributions in the past year</p>
      <div ref={viewport} className="calendar-viewport" role="region" aria-label="Contribution calendar" tabIndex={0}>
        <svg className="calendar-chart" role="img" aria-labelledby={id} viewBox={`0 0 ${weeks * 16} 136`}>
          <title id={id}>{`Daily GitHub contributions from ${formatter.format(firstDay)} to ${lastDay}`}</title>
          {calendar.days.map(({ date, level, count }, index) => {
            const day = new Date(date);
            const week = Math.floor((index + offset) / 7);
            const x = week * 16 + 1;
            return <g key={date}>
              {day.getUTCDate() === 1 && week > 1 && week < weeks - 2 && <text x={x} y={15}>{monthFormatter.format(day)}</text>}
              <rect x={x} y={25 + ((index + offset) % 7) * 16} width={13} height={13} rx={2.5} data-level={level}>
                <title>{`${formatter.format(day)} · ${count} ${count === 1 ? 'contribution' : 'contributions'}`}</title>
              </rect>
            </g>;
          })}
        </svg>
      </div>
      <div className="calendar-foot">
        <div className="calendar-sync">
          {!live && <span>Snapshot through {lastDay}</span>}
          {failed && <button className="calendar-retry" type="button" onClick={() => { setFailed(false); setAttempt(value => value + 1); }}>Retry</button>}
        </div>
        <div className="calendar-legend" aria-hidden="true"><span>Less</span>{[0, 1, 2, 3, 4].map(level => <i key={level} data-level={level} />)}<span>More</span></div>
      </div>
  </div>;
}
