import { ViewTransition, type ReactNode } from 'react';

export function PageTransition({ children }: { children: ReactNode }) {
  return <ViewTransition enter="route-in" exit="route-out" default="none">{children}</ViewTransition>;
}
