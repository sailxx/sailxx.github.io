'use client';

import { Rotate3D, RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react';

type Angle = { pitch: number; yaw: number };
type Drag = { id: number; x: number; y: number; start: Angle };

const home = { pitch: 7, yaw: -14 };
const radius = 16;
const corners = [180, 270, 0, 90].flatMap((start, corner) =>
  Array.from({ length: 9 }, (_, index) => {
    const angle = start + (index + 0.5) * 10;
    const radians = angle * Math.PI / 180;
    const x = (radius * Math.cos(radians)).toFixed(3);
    const y = (radius * Math.sin(radians)).toFixed(3);
    return { corner, angle, transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotateZ(${angle}deg) rotateY(90deg)` };
  }),
);

function orientation({ pitch, yaw }: Angle) {
  return `rotateY(${yaw}deg) rotateX(${pitch}deg)`;
}

function facesFront(yaw: number) {
  return Math.cos(yaw * Math.PI / 180) > 0;
}

function shortestAngle(angle: number) {
  return ((angle + 180) % 360 + 360) % 360 - 180;
}

export function PocketDevice({ children }: { children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const angle = useRef(home);
  const drag = useRef<Drag>(null);
  const frame = useRef<number>(null);
  const animation = useRef<Animation>(null);

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    animation.current?.cancel();
  }, []);

  function draw() {
    frame.current = null;
    if (!body.current || !front.current) return;
    body.current.style.transform = orientation(angle.current);
    const hidden = !facesFront(angle.current.yaw);
    if (front.current.inert !== hidden) front.current.inert = hidden;
  }

  function stopRotation() {
    if (!animation.current || !body.current) return;
    const matrix = new DOMMatrixReadOnly(getComputedStyle(body.current).transform);
    animation.current.cancel();
    animation.current = null;
    angle.current = {
      pitch: Math.atan2(-matrix.m32, matrix.m22) * 180 / Math.PI,
      yaw: Math.atan2(-matrix.m13, matrix.m11) * 180 / Math.PI,
    };
    draw();
  }

  function turnTo(target: Angle, animate: boolean) {
    const model = body.current;
    const from = angle.current;
    const end = { ...target, yaw: from.yaw + shortestAngle(target.yaw - from.yaw) };
    angle.current = { ...target, yaw: shortestAngle(target.yaw) };
    draw();
    if (!model || !animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const easing = getComputedStyle(model).getPropertyValue('--ease-out').trim();
    animation.current = model.animate([{ transform: orientation(from) }, { transform: orientation(end) }], {
      duration: 280,
      easing,
    });
    animation.current.onfinish = () => { animation.current = null; };
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current || (event.target as Element).closest('button,input')) return;
    stopRotation();
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: angle.current };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = '';
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    if (!active || active.id !== event.pointerId) return;
    angle.current = {
      pitch: Math.max(-65, Math.min(65, active.start.pitch - (event.clientY - active.y) * 0.65)),
      yaw: active.start.yaw + (event.clientX - active.x) * 0.85,
    };
    if (frame.current === null) frame.current = requestAnimationFrame(draw);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    angle.current = { ...angle.current, yaw: shortestAngle(angle.current.yaw) };
    delete event.currentTarget.dataset.dragging;
  }

  function rotateWithKeyboard(event: KeyboardEvent<HTMLButtonElement>) {
    const direction = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -15], ArrowDown: [0, 15] }[event.key];
    if (!direction && event.key !== 'Home') return;
    event.preventDefault();
    stopRotation();
    const { pitch, yaw } = angle.current;
    turnTo(direction ? { yaw: yaw + direction[0], pitch: Math.max(-65, Math.min(65, pitch + direction[1])) } : home, false);
  }

  return <>
    <div className="pocket-scene" onPointerDown={startDrag} onPointerMove={moveDrag} onLostPointerCapture={endDrag}>
      <div className="pocket-model" ref={body} style={{ '--case-radius': `${radius}px`, transform: orientation(home) } as CSSProperties}>
        <div className="pocket-front" ref={front}>
          {children}
          <h3 className="pocket-name">Pocket Radio</h3>
        </div>
        <div className="pocket-back" aria-hidden="true">
          <span>Pocket Radio</span>
          <small>sailxx</small>
        </div>
        <div className="pocket-wall pocket-wall-left" aria-hidden="true" />
        <div className="pocket-wall pocket-wall-right" aria-hidden="true" />
        <div className="pocket-wall pocket-wall-top" aria-hidden="true">
          <span className="pocket-jack" /><span className="pocket-hold" />
        </div>
        <div className="pocket-wall pocket-wall-bottom" aria-hidden="true"><span className="pocket-port" /></div>
        {corners.map(({ corner, angle, transform }) => <span className="pocket-wall pocket-bevel" key={angle} data-corner={corner} style={{ transform }} aria-hidden="true" />)}
      </div>
    </div>
    <div className="pocket-orbit-tools">
      <span className="pocket-orbit-hint" id="pocket-orbit-hint">Drag to rotate. <span className="sr-only">Use the arrow keys to turn, or Home to reset.</span></span>
      <button type="button" aria-label="Flip player" aria-describedby="pocket-orbit-hint" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home" onKeyDown={rotateWithKeyboard} onClick={event => {
        stopRotation();
        turnTo({ pitch: home.pitch, yaw: facesFront(angle.current.yaw) ? 180 : home.yaw }, event.detail > 0);
      }}><Rotate3D size={17} aria-hidden="true" /> Flip</button>
      <button type="button" aria-label="Reset player view" title="Reset view" onClick={event => {
        stopRotation();
        turnTo(home, event.detail > 0);
      }}><RotateCcw size={17} aria-hidden="true" /></button>
    </div>
  </>;
}
