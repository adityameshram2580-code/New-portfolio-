import React, { useEffect, useState } from 'react';

export const CursorFollower: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    setEnabled(true);

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [role="button"], [role="tab"]'));
      setActive(interactive);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      setPos({ x: currentX, y: currentY });
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden hidden lg:block"
    >
      {/* Subtle ambient light spot */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: pos.x,
          top: pos.y,
          width: 260,
          height: 260,
          background:
            'radial-gradient(circle, rgba(255,59,29,0.09) 0%, rgba(245,158,11,0.03) 40%, transparent 72%)',
        }}
      />
      {/* Minimal precision ring */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-200"
        style={{
          left: pos.x,
          top: pos.y,
          width: active ? 44 : 20,
          height: active ? 44 : 20,
          borderColor: active ? 'rgba(255,59,29,0.85)' : 'rgba(255,255,255,0.32)',
          backgroundColor: active ? 'rgba(255,59,29,0.08)' : 'transparent',
        }}
      />
    </div>
  );
};
