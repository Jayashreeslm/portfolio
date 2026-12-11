import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';
import { configureStorySequence } from '../utils/gsapConfig';
import { useLenisScroll } from './LenisScrollWrapper';
import { ScrambleText } from './reactbits/ScrambleText';

const CHAPTERS = [
  { index: '01', label: 'Top View', targetProgress: 0.0 },
  { index: '02', label: 'Side View', targetProgress: 0.45 },
  { index: '03', label: 'Portrait View', targetProgress: 0.85 },
];

export const StorySequence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgTopRef = useRef<HTMLDivElement | null>(null);
  const imgSideRef = useRef<HTMLDivElement | null>(null);
  const imgFrontRef = useRef<HTMLDivElement | null>(null);
  const act1Ref = useRef<HTMLDivElement | null>(null);
  const act2Ref = useRef<HTMLDivElement | null>(null);
  const act3Ref = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const cameraSwayRef = useRef<HTMLDivElement | null>(null);

  const [activeStage, setActiveStage] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 35, y: 45, active: false });
  const [imgErrors, setImgErrors] = useState({ top: false, side: false, front: false });
  const { scrollTo } = useLenisScroll();

  useGSAP(
    () => {
      return configureStorySequence(
        {
          container: containerRef.current,
          imgTop: imgTopRef.current,
          imgSide: imgSideRef.current,
          imgFront: imgFrontRef.current,
          act1: act1Ref.current,
          act2: act2Ref.current,
          act3: act3Ref.current,
          progressLine: progressLineRef.current,
        },
        (stage) => setActiveStage(stage)
      );
    },
    { scope: containerRef }
  );

  // Subtle 2.5D pointer camera sway across the frameless photographic planes
  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const sway = { x: 0, y: 0, tx: 0, ty: 0 };
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      sway.tx = (e.clientX / window.innerWidth - 0.5) * -18;
      sway.ty = (e.clientY / window.innerHeight - 0.5) * -12;
    };

    const tick = () => {
      sway.x += (sway.tx - sway.x) * 0.06;
      sway.y += (sway.ty - sway.y) * 0.06;
      if (cameraSwayRef.current) {
        cameraSwayRef.current.style.transform = `translate3d(${sway.x.toFixed(2)}px, ${sway.y.toFixed(2)}px, 0) scale(1.03)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  const handleJumpToChapter = (targetProgress: number) => {
    const container = containerRef.current;
    if (!container) return;
    const top = container.getBoundingClientRect().top + window.scrollY;
    const scrollable = container.offsetHeight - window.innerHeight;
    const destination = top + Math.max(scrollable, 0) * targetProgress;
    scrollTo(destination, 0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section id="about" className="relative border-b border-slate-300/15">
      {/* 3-Chapter Lenis Scrollytelling Track */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
        className="relative h-[320vh]"
      >
        {/* Sticky Full-Bleed Storytelling Stage */}
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#060B16]">
          {/* Frameless 3-Angle Photographic Layers */}
          <div
            ref={cameraSwayRef}
            className="gpu-layer absolute inset-0 h-full w-full will-change-transform"
          >
            {/* Layer 1: Top / Overhead View */}
            <div ref={imgTopRef} className="gpu-layer absolute inset-0 h-full w-full">
              {!imgErrors.top ? (
                <img
                  src={RESUME_PROFILE.portraits.overhead}
                  alt="Jayashree S seen from an overhead camera angle"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, top: true }))}
                  className="h-full w-full object-cover object-[54%_36%] md:object-[66%_34%]"
                />
              ) : (
                <div className="h-full w-full bg-[#091326]" />
              )}
            </div>

            {/* Layer 2: Side Profile View */}
            <div ref={imgSideRef} className="gpu-layer absolute inset-0 h-full w-full opacity-0">
              {!imgErrors.side ? (
                <img
                  src={RESUME_PROFILE.portraits.profile}
                  alt="Jayashree S in side profile looking toward the horizon"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, side: true }))}
                  className="h-full w-full object-cover object-[52%_24%] md:object-[64%_24%]"
                />
              ) : (
                <div className="h-full w-full bg-[#0B1730]" />
              )}
            </div>

            {/* Layer 3: Close Portrait View */}
            <div ref={imgFrontRef} className="gpu-layer absolute inset-0 h-full w-full opacity-0">
              {!imgErrors.front ? (
                <img
                  src={RESUME_PROFILE.portraits.primary}
                  alt="Jayashree S sunlit close-up portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErrors((prev) => ({ ...prev, front: true }))}
                  className="h-full w-full object-cover object-[50%_20%] md:object-[62%_20%]"
                />
              ) : (
                <div className="h-full w-full bg-[#0E1E3D]" />
              )}
            </div>
          </div>

          {/* Calm Blue-Toned Atmospheric Scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B16] via-[#09152B]/65 to-[#060B16]/45 md:bg-gradient-to-r md:from-[#060B16] md:via-[#09152B]/80 md:to-[#0C1D3E]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#060B16] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060B16]/75 to-transparent"
          />

          {/* Interactive Cool Metallic Spotlight Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0.4,
              background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(125, 211, 252, 0.14), transparent 64%)`,
            }}
          />

          {/* Editorial Storytelling Overlays */}
          <div className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col justify-between px-6 pb-8 pt-24 md:px-10 md:pb-12 md:pt-28">
            {/* Top Story Chapter Indicator */}
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-xs">
                {CHAPTERS.map((chap, idx) => {
                  const isActive = activeStage === idx;
                  return (
                    <button
                      key={chap.index}
                      type="button"
                      onClick={() => handleJumpToChapter(chap.targetProgress)}
                      className={`inline-flex items-center gap-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 ${
                        isActive ? 'text-[#7DD3FC] font-semibold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="font-mono-tabular">{chap.index}.</span>
                      <span>{chap.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden h-px w-36 overflow-hidden bg-slate-300/20 sm:block">
                <div
                  ref={progressLineRef}
                  className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-slate-200 to-[#7DD3FC]"
                />
              </div>
            </div>

            {/* Central Overlapping Story Acts */}
            <div className="relative my-auto min-h-[300px] max-w-2xl md:min-h-[340px]">
              {/* ACT I: Top View */}
              <div ref={act1Ref} className="gpu-layer absolute inset-x-0 top-1/2 -translate-y-1/2">
                <p className="text-xs font-medium text-[#93C5FD] md:text-sm">
                  01. Overview · Top Perspective
                </p>

                <h2 className="mt-4 text-balance font-display text-[clamp(2rem,3.8vw,3.3rem)] font-bold leading-[1.1] tracking-tight text-white">
                  Seeing the broader system before writing a single line.
                </h2>

                <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-200 md:text-[17px]">
                  Approaching computer science from an architectural view—connecting artificial
                  intelligence, responsive web tooling, and secure engineering practices.
                </p>
              </div>

              {/* ACT II: Side View */}
              <div
                ref={act2Ref}
                className="gpu-layer invisible absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0"
              >
                <p className="text-xs font-medium text-[#93C5FD] md:text-sm">
                  02. Perspective · Side Profile
                </p>

                <ScrambleText
                  as="h2"
                  active={activeStage === 1}
                  text="Turning curiosity into applied AI, cyber security, and code."
                  className="mt-4 text-balance font-display text-[clamp(2rem,3.8vw,3.3rem)] font-bold leading-[1.1] tracking-tight text-white"
                />

                <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-200 md:text-[17px]">
                  Completed a 120-hour AI Virtual Internship in Cyber Security with AI through The
                  AI School and ICT Academy, exploring how intelligent automation strengthens modern
                  digital systems.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
                  <span>{RESUME_PROFILE.education.degree}</span>
                  <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
                  <span className="font-mono-tabular">{RESUME_PROFILE.education.period}</span>
                  <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
                  <span className="font-mono-tabular text-[#BAE6FD]">
                    CGPA {RESUME_PROFILE.education.cgpa}
                  </span>
                  <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
                  <span>Python &amp; AI Web Development</span>
                </div>
              </div>

              {/* ACT III: Other / Portrait View */}
              <div
                ref={act3Ref}
                className="gpu-layer invisible absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0"
              >
                <p className="text-xs font-medium text-[#93C5FD] md:text-sm">
                  03. Vision · Close Portrait
                </p>

                <ScrambleText
                  as="h2"
                  active={activeStage === 2}
                  text="Built through national hackathons, paper presentations & coding leagues."
                  className="mt-4 text-balance font-display text-[clamp(2rem,3.8vw,3.3rem)] font-bold leading-[1.1] tracking-tight text-white"
                />

                <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-slate-200 md:text-[17px]">
                  {RESUME_PROFILE.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollTo('#experience', -40)}
                    className="metallic-cta inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Explore Milestones &amp; Details</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <span className="text-xs text-slate-300">
                    Languages: {RESUME_PROFILE.languages.join(' · ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Scroll Cue */}
            <div className="flex items-center justify-between gap-4 text-xs text-slate-300">
              <span>{RESUME_PROFILE.education.institution} · {RESUME_PROFILE.location}</span>
              <div className="inline-flex items-center gap-1.5">
                <span>Scroll to shift perspective</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Proof Strip */}
      <div className="border-t border-slate-300/15 bg-[#070E1D]/90">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4 md:px-10">
          {RESUME_PROFILE.heroMetrics.map((metric) => (
            <div key={metric.label}>
              <div className="metallic-sheen-text font-display font-mono-tabular text-2xl font-bold tracking-tight md:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-slate-400">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Marquee Divider */}
      <div className="border-t border-slate-300/15 bg-[#091326]/95 py-3">
        <div className="animate-marquee text-xs font-medium tracking-wide text-slate-400">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 px-3 whitespace-nowrap">
              <span>Artificial Intelligence</span>
              <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
              <span>Cyber Security with AI</span>
              <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
              <span>Python Programming</span>
              <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
              <span>AI-Assisted Web Development</span>
              <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
              <span>National Hackathons</span>
              <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
              <span>Technical Paper Presentations</span>
              <span aria-hidden="true" className="text-[#7DD3FC]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
