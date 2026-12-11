import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from '../../utils/gsapConfig';

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: 'p' | 'h2' | 'h3' | 'span';
  /** Optional external trigger (useful inside sticky scrollytelling stages). */
  active?: boolean;
}

const CHAR_POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

/**
 * GSAP ScrollTrigger / stage-driven character scramble reveal.
 * Renders real legible text immediately in the DOM for accessibility/reduced-motion,
 * and scrambles into place smoothly when triggered.
 */
export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  as: Tag = 'p',
  active,
}) => {
  const elRef = useRef<HTMLElement | null>(null);
  const [displayText, setDisplayText] = useState(text);
  const hasPlayedRef = useRef(false);

  const playScramble = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayText(text);
      return () => {};
    }

    let rafId = 0;
    const totalFrames = 28;
    let frame = 0;

    const step = () => {
      frame++;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      let next = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '.' || ch === ',' || ch === '–' || ch === '-') {
          next += ch;
        } else if (i < revealedCount) {
          next += ch;
        } else {
          next += CHAR_POOL[Math.floor(Math.random() * CHAR_POOL.length)];
        }
      }

      setDisplayText(next);

      if (frame < totalFrames) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayText(text);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  };

  useEffect(() => {
    if (active === undefined) return;
    if (active && !hasPlayedRef.current) {
      hasPlayedRef.current = true;
      return playScramble();
    }
    if (!active) {
      hasPlayedRef.current = false;
    }
  }, [active, text]);

  useGSAP(
    () => {
      if (active !== undefined) return;
      const el = elRef.current;
      if (!el) return;

      let cleanupScramble = () => {};
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 84%',
        once: true,
        onEnter: () => {
          cleanupScramble = playScramble();
        },
      });

      return () => {
        st.kill();
        cleanupScramble();
      };
    },
    { scope: elRef, dependencies: [text, active] }
  );

  return (
    <Tag ref={elRef as React.RefObject<never>} className={className} aria-label={text}>
      {displayText}
    </Tag>
  );
};
