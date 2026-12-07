'use client';

import { useSyncExternalStore } from 'react';

const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}

export function TerminalClock() {
  const time = useSyncExternalStore(subscribe, () => format.format(), () => '');
  return <time className="terminal-clock" dateTime={time || undefined} aria-label={time ? `Local time ${time}` : undefined}>{time || '--:--'}</time>;
}
