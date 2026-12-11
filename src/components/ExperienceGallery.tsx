import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { MILESTONES, MilestoneItem } from '../data/resumeData';
import { configureHorizontalGallery } from '../utils/gsapConfig';
import { MilestoneArtwork } from './MilestoneArtwork';
import { SpotlightCard } from './reactbits/SpotlightCard';

interface ExperienceGalleryProps {
  onSelectMilestone: (item: MilestoneItem) => void;
}

export const ExperienceGallery: React.FC<ExperienceGalleryProps> = ({ onSelectMilestone }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      return configureHorizontalGallery(
        sectionRef.current,
        trackRef.current,
        progressBarRef.current
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-slate-300/15 bg-gradient-to-b from-[#071021] via-[#09152C] to-[#060C19] py-16 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#93C5FD]">02. Experience &amp; Technical Milestones</p>
            <h2 className="metallic-sheen-text mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Internships, Hackathons &amp; Symposiums
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-400">
            Scroll to traverse verified engineering milestones. Select any card to inspect full
            details.
          </p>
        </div>

        {/* Desktop Horizontal Progress Track */}
        <div className="mt-6 hidden h-px w-full overflow-hidden bg-slate-300/15 lg:block">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-slate-200 to-[#7DD3FC] transition-transform duration-75"
          />
        </div>
      </div>

      {/* Horizontal Track on Desktop (>= 1024px) / Responsive Grid on Mobile & Tablet */}
      <div className="mt-10 w-full px-6 md:px-10 lg:px-0">
        <div
          ref={trackRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-8 lg:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] lg:pr-16"
        >
          {MILESTONES.map((item) => (
            <div
              key={item.id}
              className="w-full lg:w-[440px] lg:shrink-0"
            >
              <SpotlightCard
                enableTilt
                cursorVariant="view"
                cursorLabel="Inspect"
                onClick={() => onSelectMilestone(item)}
                className="group h-full cursor-pointer"
              >
                <article className="flex h-full flex-col justify-between p-6">
                  <div>
                    {/* Top Index + Unboxed Metadata */}
                    <div
                      className="flex items-center justify-between text-xs text-slate-400"
                      style={{ transform: 'translateZ(18px)' }}
                    >
                      <span>
                        <span className="font-mono-tabular text-[#7DD3FC]">{item.index}.</span>{' '}
                        {item.category}
                      </span>
                      <span className="font-mono-tabular">{item.timeframe}</span>
                    </div>

                    {/* 2.5D Floating Artwork Plane */}
                    <div
                      className="mt-4 overflow-hidden rounded-xl border border-slate-300/15 bg-[#071124]"
                      style={{ transform: 'translateZ(28px)' }}
                    >
                      <div className="aspect-[2/1] w-full">
                        <MilestoneArtwork theme={item.visualTheme} />
                      </div>
                    </div>

                    {/* Title & Organization */}
                    <div className="mt-5" style={{ transform: 'translateZ(38px)' }}>
                      <h3 className="font-display text-xl font-bold tracking-tight text-white group-hover:text-[#BAE6FD] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.organization}
                        <span aria-hidden="true" className="mx-1.5 text-slate-600">
                          ·
                        </span>
                        {item.location}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div
                    className="mt-6 flex items-center justify-between border-t border-slate-300/15 pt-4 text-xs"
                    style={{ transform: 'translateZ(22px)' }}
                  >
                    <span className="font-mono-tabular text-slate-400">{item.metricLabel}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectMilestone(item);
                      }}
                      className="inline-flex items-center gap-1 font-medium text-[#7DD3FC] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
