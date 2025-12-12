"use client";
// File: components/MagnetLines.tsx
import React, { useEffect, useRef } from 'react';

export type MagnetLinesProps = {
  /** number of horizontal lines */
  count?: number;
  /** vertical spacing between lines in px */
  gap?: number;
  /** maximum translate in px when cursor near */
  maxTranslate?: number;
  /** strength exponent controls falloff (>=1) */
  strength?: number;
  className?: string;
  /** line thickness */
  thickness?: number;
  /** line color (Tailwind class or raw color) - prefer tailwind classes for theming */
  colorClass?: string;
  /** disable the effect (static) */
  disabled?: boolean;
};

export default function MagnetLines({
  count = 6,
  gap = 18,
  maxTranslate = 18,
  strength = 1.6,
  className = '',
  thickness = 2,
  colorClass = 'bg-slate-300',
  disabled = false,
}: MagnetLinesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

useEffect(() => {
  const el = containerRef.current;
  if (!el || disabled) return;

  const touchOpts = { passive: true } as AddEventListenerOptions;

  function onMove(e: MouseEvent) {
    // el was checked above and is captured by closure
    const rect = el.getBoundingClientRect();
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    schedule();
  }

  function onLeave() {
    mouseRef.current = { x: -9999, y: -9999 };
    schedule();
  }

  function onTouchMove(ev: TouchEvent) {
    if (!ev.touches?.[0]) return;
    const rect = el.getBoundingClientRect();
    mouseRef.current = {
      x: ev.touches[0].clientX - rect.left,
      y: ev.touches[0].clientY - rect.top,
    };
    schedule();
  }

  el.addEventListener('mousemove', onMove);
  el.addEventListener('mouseleave', onLeave);
  el.addEventListener('touchmove', onTouchMove, touchOpts);
  el.addEventListener('touchend', onLeave);

  return () => {
    el.removeEventListener('mousemove', onMove);
    el.removeEventListener('mouseleave', onLeave);
    el.removeEventListener('touchmove', onTouchMove, touchOpts as EventListenerOptions);
    el.removeEventListener('touchend', onLeave);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };
}, [disabled]);



  function schedule() {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const children = Array.from(el.querySelectorAll('[data-line-index]')) as HTMLElement[];
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      children.forEach((child) => {
        const index = Number(child.dataset.lineIndex);
        // position of the line
        const lineY = (index + 0.5) * gap;

        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;

        // distance from cursor to line point (approximate using center of line horizontally)
        const dx = mx - centerX;
        const dy = my - lineY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // normalized influence (close => 1, far => 0)
        const influence = Math.max(0, 1 - dist / (rect.width));
        const falloff = Math.pow(influence, strength);

        const tx = (dx / (rect.width / 2)) * maxTranslate * falloff;
        const ty = (dy / (rect.height / 2)) * (maxTranslate / 3) * falloff; // smaller vertical adjust

        // apply transform
        child.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });
    });
  }

  // Build lines array ensuring we handle edge cases (count <=0 etc.)
  const safeCount = Math.max(0, Math.floor(count));
  const totalHeight = safeCount * gap - (safeCount > 0 ? gap - thickness : 0);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ padding: 12, height: totalHeight || undefined }}
      role="presentation"
      aria-hidden={disabled}
    >
      <div className="flex flex-col gap-0" style={{ rowGap: gap }}>
        {Array.from({ length: safeCount }).map((_, i) => (
          <div
            key={i}
            data-line-index={i}
            className={`w-full ${colorClass} rounded-full`} 
            style={{ height: thickness, transition: 'transform 220ms cubic-bezier(.2,.9,.2,1)' }}
          />
        ))}
      </div>
    </div>
  );
}


