import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Download } from 'lucide-react';
import {
  CERTIFICATIONS,
  CertificationItem,
  RESUME_PROFILE,
} from '../data/resumeData';
import { configureBentoStagger } from '../utils/gsapConfig';
import { SpotlightCard } from './reactbits/SpotlightCard';

type BentoFilter = 'all' | 'academic' | 'certifications' | 'profiles';

interface ResumeBentoGridProps {
  onSelectCertification: (item: CertificationItem) => void;
  onOpenResume: () => void;
}

export const ResumeBentoGrid: React.FC<ResumeBentoGridProps> = ({
  onSelectCertification,
  onOpenResume,
}) => {
  const [filter, setFilter] = useState<BentoFilter>('all');
  const gridRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      return configureBentoStagger(gridRef.current);
    },
    { scope: gridRef }
  );

  const showAcademic = filter === 'all' || filter === 'academic';
  const showCertifications = filter === 'all' || filter === 'certifications';
  const showProfiles = filter === 'all' || filter === 'profiles';

  const filterButtons: { id: BentoFilter; label: string }[] = [
    { id: 'all', label: 'All Credentials' },
    { id: 'academic', label: 'Education & Skills' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'profiles', label: 'Profiles & Resume' },
  ];

  return (
    <section id="resume" className="relative border-b border-slate-300/15 py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#93C5FD]">03. Interactive Resume Matrix</p>
            <h2 className="metallic-sheen-text mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Education, Skills &amp; Verified Credentials
            </h2>
          </div>

          {/* Interactive Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter resume sections"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-300/15 bg-[#0B1528]/85 p-1"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'metallic-cta font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6"
        >
          {/* Card 1: Education (Wide Span 3) */}
          {showAcademic && (
            <div data-bento-card className="md:col-span-3">
              <SpotlightCard className="h-full p-6 md:p-7" cursorVariant="tilt">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="text-[#7DD3FC] font-medium">Education</span>
                      <span className="font-mono-tabular">{RESUME_PROFILE.education.period}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                      {RESUME_PROFILE.education.degree}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      {RESUME_PROFILE.education.institution} · {RESUME_PROFILE.education.city}
                    </p>
                    <p className="mt-2 font-mono-tabular text-sm font-medium text-[#7DD3FC]">
                      CGPA {RESUME_PROFILE.education.cgpa} / 10.0
                    </p>
                  </div>

                  <div className="mt-8 border-t border-slate-300/15 pt-4 text-xs text-slate-400">
                    Active participation in technical symposiums, coding leagues, national
                    hackathons, and AI virtual training programs.
                  </div>
                </div>
              </SpotlightCard>
            </div>
          )}

          {/* Card 2: Technical Skills & Interests (Wide Span 3) */}
          {showAcademic && (
            <div data-bento-card className="md:col-span-3">
              <SpotlightCard className="h-full p-6 md:p-7" cursorVariant="tilt">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="text-[#7DD3FC] font-medium">Technical Skills &amp; Focus</span>
                  <span>Core Stack</span>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="border-b border-slate-300/15 pb-3">
                    <div className="text-xs text-slate-400">Programming</div>
                    <div className="mt-1 font-display text-lg font-semibold text-white">
                      {RESUME_PROFILE.skills.programming.join(' · ')}
                    </div>
                  </div>

                  <div className="border-b border-slate-300/15 pb-3">
                    <div className="text-xs text-slate-400">Web Development</div>
                    <div className="mt-1 text-sm font-medium text-slate-200">
                      {RESUME_PROFILE.skills.webDevelopment.join(' · ')}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-400">Domain Interests</div>
                    <div className="mt-1 text-sm text-slate-300">
                      {RESUME_PROFILE.skills.interests.join(' · ')}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          )}

          {/* Card 3: Certifications Directory (Span 4) */}
          {showCertifications && (
            <div
              data-bento-card
              className={filter === 'certifications' ? 'md:col-span-6' : 'md:col-span-4'}
            >
              <SpotlightCard className="h-full p-6 md:p-7" enableTilt={false}>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="text-[#7DD3FC] font-medium">Certifications</span>
                  <span className="font-mono-tabular">05 Verified Records</span>
                </div>

                <div className="mt-4 divide-y divide-slate-300/15">
                  {CERTIFICATIONS.map((cert) => (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => onSelectCertification(cert)}
                      data-cursor="view"
                      data-cursor-label="View"
                      className="group flex w-full items-start justify-between gap-4 py-3.5 text-left transition-colors hover:bg-slate-200/[0.03]"
                    >
                      <div>
                        <div className="text-sm font-medium text-white group-hover:text-[#BAE6FD] transition-colors">
                          {cert.title}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">{cert.issuer}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 pt-0.5 text-xs text-slate-400">
                        <span className="font-mono-tabular">{cert.date}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-[#7DD3FC]" aria-hidden="true" />
                      </div>
                    </button>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          )}

          {/* Card 4: Languages & Resume Action (Span 2) */}
          {showProfiles && (
            <div
              data-bento-card
              className={filter === 'profiles' ? 'md:col-span-6' : 'md:col-span-2'}
            >
              <SpotlightCard className="h-full p-6 md:p-7" cursorVariant="tilt">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#7DD3FC]">Personal &amp; Links</div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      Languages &amp; Profiles
                    </h3>

                    <div className="mt-4 space-y-2.5 text-sm">
                      <div>
                        <span className="text-slate-400">Languages: </span>
                        <span className="text-slate-200">{RESUME_PROFILE.languages.join(', ')}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">GitHub: </span>
                        <a
                          href={RESUME_PROFILE.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-200 underline decoration-slate-300/30 underline-offset-4 hover:text-[#7DD3FC]"
                        >
                          Jayashreeslm
                        </a>
                      </div>
                      <div>
                        <span className="text-slate-400">LinkedIn: </span>
                        <a
                          href={RESUME_PROFILE.linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-200 underline decoration-slate-300/30 underline-offset-4 hover:text-[#7DD3FC]"
                        >
                          jayashree-s-0417a1395
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-2.5 border-t border-slate-300/15 pt-5">
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="metallic-cta inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all whitespace-nowrap"
                    >
                      <span>Preview Resume PDF</span>
                    </button>
                    <a
                      href={RESUME_PROFILE.resumePdfUrl}
                      download="Jayashree_S_Resume.pdf"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300/20 bg-transparent px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-[#7DD3FC]/50 hover:text-white transition-colors whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
