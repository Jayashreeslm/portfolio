import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Hero Z-Axis Recession Configuration:
 * Scales and recedes the Name Hero stage along the Z-axis as the user scrolls into the 3-image story.
 */
export function configureHeroDepthAnimation(
  stageEl: HTMLElement | null,
  triggerEl: HTMLElement | null
) {
  if (!stageEl || !triggerEl) return;

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.to(stageEl, {
      scale: 0.9,
      z: -140,
      yPercent: -5,
      opacity: 0.12,
      filter: 'blur(4px)',
      ease: 'none',
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
      },
    });
  });

  return () => mm.revert();
}

export interface StoryRefs {
  container: HTMLElement | null;
  imgTop: HTMLElement | null;
  imgSide: HTMLElement | null;
  imgFront: HTMLElement | null;
  act1: HTMLElement | null;
  act2: HTMLElement | null;
  act3: HTMLElement | null;
  progressLine: HTMLElement | null;
}

/**
 * 3-Chapter Lenis Scrollytelling Configuration:
 * Smoothly transitions across three camera angles without card frames:
 * Act I (Top/Overhead View) -> Act II (Side View) -> Act III (Close Portrait View).
 */
export function configureStorySequence(
  refs: StoryRefs,
  onStageChange?: (stage: number) => void
) {
  const { container, imgTop, imgSide, imgFront, act1, act2, act3, progressLine } = refs;
  if (!container || !imgTop || !imgSide || !imgFront || !act1 || !act2 || !act3) return;

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Initial state: Top view & Act I visible; Side & Front views staged for smooth morph
    gsap.set(imgTop, { autoAlpha: 1, scale: 1.04, yPercent: 0, filter: 'blur(0px)' });
    gsap.set(imgSide, { autoAlpha: 0, scale: 1.1, xPercent: 4, filter: 'blur(6px)' });
    gsap.set(imgFront, { autoAlpha: 0, scale: 1.1, xPercent: 3, filter: 'blur(6px)' });

    gsap.set(act1, { autoAlpha: 1, y: 0 });
    gsap.set(act2, { autoAlpha: 0, y: 36 });
    gsap.set(act3, { autoAlpha: 0, y: 36 });

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.85,
        onUpdate: (self) => {
          if (progressLine) {
            progressLine.style.transform = `scaleX(${self.progress})`;
          }
          if (onStageChange) {
            const p = self.progress;
            const nextStage = p < 0.32 ? 0 : p < 0.66 ? 1 : 2;
            onStageChange(nextStage);
          }
        },
      },
    });

    // Act I subtle camera drift while reading (0.00 -> 0.22)
    tl.to(imgTop, { scale: 1.08, yPercent: -2, duration: 0.22, ease: 'none' }, 0);

    // Transition I -> II: Top View glides out as Side View resolves (0.22 -> 0.44)
    tl.to(act1, { autoAlpha: 0, y: -36, duration: 0.14 }, 0.22)
      .to(
        imgTop,
        { autoAlpha: 0, scale: 1.16, yPercent: -6, filter: 'blur(6px)', duration: 0.22 },
        0.22
      )
      .to(
        imgSide,
        { autoAlpha: 1, scale: 1.02, xPercent: 0, filter: 'blur(0px)', duration: 0.22 },
        0.24
      )
      .to(act2, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.32);

    // Act II hold with gentle horizon drift (0.44 -> 0.58)
    tl.to(imgSide, { scale: 1.0, xPercent: -1.5, duration: 0.14, ease: 'none' }, 0.44);

    // Transition II -> III: Side View sweeps across into Front Portrait View (0.58 -> 0.80)
    tl.to(act2, { autoAlpha: 0, y: -36, duration: 0.14 }, 0.58)
      .to(
        imgSide,
        { autoAlpha: 0, scale: 1.08, xPercent: -5, filter: 'blur(6px)', duration: 0.22 },
        0.58
      )
      .to(
        imgFront,
        { autoAlpha: 1, scale: 1.02, xPercent: 0, filter: 'blur(0px)', duration: 0.22 },
        0.60
      )
      .to(act3, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.68);

    // Act III final settle (0.80 -> 1.00)
    tl.to(imgFront, { scale: 1.0, duration: 0.20, ease: 'none' }, 0.80);

    return () => {
      tl.kill();
    };
  });

  return () => mm.revert();
}

/**
 * Layered 2.5D Parallax Configuration:
 * Translates elements marked with [data-parallax-depth] at different rates to create depth planes.
 */
export function configureParallaxLayers(containerEl: HTMLElement | null) {
  if (!containerEl) return;

  const mm = gsap.matchMedia();

  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    const layers = containerEl.querySelectorAll<HTMLElement>('[data-parallax-depth]');
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.parallaxDepth || '0');
      gsap.to(layer, {
        y: () => depth * -75,
        ease: 'none',
        scrollTrigger: {
          trigger: containerEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  });

  return () => mm.revert();
}

/**
 * Horizontal Scroll Gallery Configuration:
 * Pins the experience gallery on desktop viewports and scrubs horizontally synced with Lenis.
 * Gracefully collapses to a vertical stack on screens narrower than 1024px.
 */
export function configureHorizontalGallery(
  sectionEl: HTMLElement | null,
  trackEl: HTMLElement | null,
  progressBarEl?: HTMLElement | null
) {
  if (!sectionEl || !trackEl) return;

  const mm = gsap.matchMedia();

  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const getDistance = () => {
      const overflow = trackEl.scrollWidth - window.innerWidth + 96;
      return overflow > 0 ? overflow : 0;
    };

    const tween = gsap.to(trackEl, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: sectionEl,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${Math.max(getDistance(), 600)}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressBarEl) {
            progressBarEl.style.transform = `scaleX(${self.progress})`;
          }
        },
      },
    });

    return () => {
      tween.kill();
    };
  });

  return () => mm.revert();
}

/**
 * Bento Grid Stagger Configuration:
 * Crisp compositor-only reveal when the resume grid enters the viewport.
 */
export function configureBentoStagger(gridEl: HTMLElement | null) {
  if (!gridEl) return;

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const items = gridEl.querySelectorAll<HTMLElement>('[data-bento-card]');
    if (!items.length) return;

    gsap.fromTo(
      items,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridEl,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });

  return () => mm.revert();
}
