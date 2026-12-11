import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  spotlightColor?: string;
  onClick?: () => void;
  cursorVariant?: 'tilt' | 'view' | 'link';
  cursorLabel?: string;
}

/**
 * ReactBits-inspired Spotlight Card combined with GPU-accelerated 2.5D CSS 3D tilt.
 * Gracefully disables tilt on coarse touch pointers and reduced-motion environments.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  enableTilt = true,
  spotlightColor = 'rgba(125, 211, 252, 0.14)',
  onClick,
  cursorVariant = 'tilt',
  cursorLabel,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, opacity: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const canAnimate3D = () => {
    if (typeof window === 'undefined') return false;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return fine && !reduced;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCoords({ x, y, opacity: 1 });

    if (enableTilt && canAnimate3D()) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      setTilt({
        rx: Number((-py * 10).toFixed(2)),
        ry: Number((px * 10).toFixed(2)),
      });
    }
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, opacity: 0 }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={cursorVariant}
      data-cursor-label={cursorLabel}
      style={{
        transform: enableTilt
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : undefined,
        transformStyle: 'preserve-3d',
      }}
      className={`relative overflow-hidden rounded-2xl border border-slate-300/15 bg-gradient-to-br from-[#0E1A33]/90 via-[#091224]/90 to-[#060C1A]/95 shadow-[inset_0_1px_0_rgba(226,232,240,0.12)] transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: coords.opacity,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full" style={{ transformStyle: 'preserve-3d' }}>
        {children}
      </div>
    </div>
  );
};
