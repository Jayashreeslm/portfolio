import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';
import { configureHeroDepthAnimation } from '../utils/gsapConfig';
import { useLenisScroll } from './LenisScrollWrapper';
import { VariableProximityText } from './reactbits/VariableProximityText';

interface NameHeroSectionProps {
  onOpenResume: () => void;
}

export const NameHeroSection: React.FC<NameHeroSectionProps> = ({ onOpenResume }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });
  const { scrollTo } = useLenisScroll();

  useGSAP(
    () => {
      return configureHeroDepthAnimation(stageRef.current, sectionRef.current);
    },
    { scope: sectionRef }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      className="perspective-stage relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-slate-300/15"
    >
      {/* Interactive Cool Metallic Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0.45,
          background: `radial-gradient(720px circle at ${spotlight.x}% ${spotlight.y}%, rgba(125, 211, 252, 0.14), transparent 64%)`,
        }}
      />

      <div
        ref={stageRef}
        className="gpu-layer preserve-3d relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-6 pb-10 pt-28 md:px-10 md:pb-14 md:pt-36"
      >
        <div className="my-auto max-w-4xl">
          <p className="text-xs font-medium text-[#93C5FD] md:text-sm">
            {RESUME_PROFILE.headline}
            <span aria-hidden="true" className="mx-2 text-slate-500">
              ·
            </span>
            {RESUME_PROFILE.location}
          </p>

          <h1 className="mt-5 font-display text-[clamp(3.1rem,8vw,6.8rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
            <VariableProximityText
              text={RESUME_PROFILE.name}
              radius={200}
              minWeight={600}
              maxWeight={800}
            />
          </h1>

          <p className="mt-6 max-w-[58ch] text-balance font-display text-xl font-medium leading-snug text-slate-200 md:text-2xl">
            Engineering intelligent web experiences with AI, cyber security, and Python.
          </p>

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-slate-400">
            B.E. Computer Science and Engineering student at {RESUME_PROFILE.education.institution}{' '}
            ({RESUME_PROFILE.education.period}) with an{' '}
            <span className="font-mono-tabular text-slate-200">
              {RESUME_PROFILE.education.cgpa} CGPA
            </span>
            , national hackathon experience, and a 120-hour AI Cyber Security internship.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => scrollTo('#about', 0)}
              className="metallic-cta inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <span>Scroll Into Story</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 border-b border-slate-300/35 pb-1 text-sm font-medium text-slate-100 hover:border-[#7DD3FC] hover:text-[#7DD3FC] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Inspect Resume</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Direct Links & Scroll Prompt */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300/15 pt-6 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={RESUME_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#7DD3FC] transition-colors whitespace-nowrap"
            >
              {RESUME_PROFILE.githubLabel}
            </a>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <a
              href={RESUME_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#7DD3FC] transition-colors whitespace-nowrap"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <a
              href={`mailto:${RESUME_PROFILE.email}`}
              className="hover:text-[#7DD3FC] transition-colors whitespace-nowrap"
            >
              {RESUME_PROFILE.email}
            </a>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('#about', 0)}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Scroll to view gallery story</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
