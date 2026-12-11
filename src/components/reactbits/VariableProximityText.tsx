import React, { useEffect, useRef } from 'react';

interface VariableProximityTextProps {
  text: string;
  className?: string;
  radius?: number;
  minWeight?: number;
  maxWeight?: number;
}

/**
 * ReactBits-inspired Variable Proximity Text effect.
 * Interpolates individual character font-weight and subtle Z-scale based on pointer distance.
 */
export const VariableProximityText: React.FC<VariableProximityTextProps> = ({
  text,
  className = '',
  radius = 150,
  minWeight = 450,
  maxWeight = 800,
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    const updateChars = () => {
      charRefs.current.forEach((span) => {
        if (!span) return;
        const rect = span.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(pointerX - cx, pointerY - cy);

        if (dist < radius) {
          const factor = 1 - dist / radius;
          const eased = factor * factor;
          const weight = Math.round(minWeight + (maxWeight - minWeight) * eased);
          const scale = 1 + eased * 0.08;
          span.style.fontVariationSettings = `'wght' ${weight}`;
          span.style.fontWeight = `${weight}`;
          span.style.transform = `translate3d(0, ${-eased * 3}px, 0) scale(${scale})`;
          span.style.color = eased > 0.45 ? '#93C5FD' : '';
        } else {
          span.style.fontVariationSettings = `'wght' ${minWeight}`;
          span.style.fontWeight = `${minWeight}`;
          span.style.transform = 'translate3d(0, 0, 0) scale(1)';
          span.style.color = '';
        }
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateChars);
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateChars);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [radius, minWeight, maxWeight]);

  const words = text.split(' ');
  let globalIndex = 0;

  return (
    <span ref={containerRef} className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {word.split('').map((char) => {
            const idx = globalIndex++;
            return (
              <span
                key={idx}
                ref={(el) => {
                  charRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="inline-block transition-[color] duration-150 will-change-transform"
                style={{ fontWeight: minWeight }}
              >
                {char}
              </span>
            );
          })}
          {wIdx < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
        </span>
      ))}
    </span>
  );
};
