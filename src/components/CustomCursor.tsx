import React, { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'link' | 'tilt' | 'view' | 'text';

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState<string>('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest<HTMLElement>('[data-cursor], a, button');
      if (!interactive) {
        setVariant('default');
        setLabel('');
        return;
      }

      const custom = interactive.dataset.cursor as CursorVariant | undefined;
      const customLabel = interactive.dataset.cursorLabel || '';
      if (custom) {
        setVariant(custom);
        setLabel(customLabel);
      } else if (interactive.tagName === 'A' || interactive.tagName === 'BUTTON') {
        setVariant('link');
        setLabel('');
      }
    };

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  const ringSize =
    variant === 'view'
      ? 'h-16 w-16 border-[#7DD3FC] bg-[#7DD3FC]/15 backdrop-blur-xs'
      : variant === 'tilt'
        ? 'h-12 w-12 border-[#93C5FD]/70 bg-slate-200/5'
        : variant === 'link'
          ? 'h-10 w-10 border-[#7DD3FC] scale-110'
          : 'h-7 w-7 border-slate-300/35';

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-200 ease-out will-change-transform ${ringSize}`}
      >
        {label ? (
          <span className="text-[10px] font-medium tracking-wide text-[#BAE6FD] whitespace-nowrap">
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[101] h-1.5 w-1.5 rounded-full bg-[#7DD3FC] transition-opacity duration-150 will-change-transform ${
          variant === 'view' ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </>
  );
};
