import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../utils/gsapConfig';

interface ScrollTelemetry {
  velocity: number;
  progress: number;
  scrollY: number;
}

interface LenisContextValue {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  telemetryRef: React.MutableRefObject<ScrollTelemetry>;
}

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  scrollTo: () => {},
  telemetryRef: { current: { velocity: 0, progress: 0, scrollY: 0 } },
});

export const useLenisScroll = () => useContext(LenisContext);

interface LenisScrollWrapperProps {
  children: React.ReactNode;
}

export const LenisScrollWrapper: React.FC<LenisScrollWrapperProps> = ({ children }) => {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const telemetryRef = useRef<ScrollTelemetry>({ velocity: 0, progress: 0, scrollY: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    setLenisInstance(lenis);

    lenis.on('scroll', (e: Lenis) => {
      telemetryRef.current = {
        velocity: e.velocity,
        progress: e.progress,
        scrollY: e.scroll,
      };
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, []);

  const scrollTo = (target: string | number | HTMLElement, offset = -64) => {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <LenisContext.Provider value={{ lenis: lenisInstance, scrollTo, telemetryRef }}>
      {children}
    </LenisContext.Provider>
  );
};
