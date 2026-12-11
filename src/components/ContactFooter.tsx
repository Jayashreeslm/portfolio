import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';
import { useLenisScroll } from './LenisScrollWrapper';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useLenisScroll();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="relative bg-gradient-to-b from-[#071021] to-[#050A14] pt-20 pb-12">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-300/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#93C5FD]">04. Connect</p>
            <h2 className="metallic-sheen-text mt-3 max-w-xl text-balance font-display text-3xl font-bold tracking-tight md:text-5xl">
              Open to internships, hackathons &amp; collaborative engineering.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
              Reach out directly via email or connect on GitHub and LinkedIn to discuss AI web
              projects, cyber security initiatives, or student engineering collaborations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${RESUME_PROFILE.email}`}
                className="metallic-cta inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all whitespace-nowrap shrink-0"
              >
                <span>Email {RESUME_PROFILE.email}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300/20 bg-[#0B1528]/80 px-4 py-3 text-sm font-medium text-slate-200 hover:border-[#7DD3FC]/50 transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:content-end">
            <div>
              <div className="text-xs text-slate-500">Direct Contact</div>
              <div className="mt-2 space-y-1.5 text-sm text-slate-300">
                <div>{RESUME_PROFILE.location}</div>
                <div className="font-mono-tabular">
                  <a href={`tel:${RESUME_PROFILE.phone}`} className="hover:text-white transition-colors">
                    +91 {RESUME_PROFILE.phone}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Online Profiles</div>
              <div className="mt-2 flex flex-col space-y-1.5 text-sm text-slate-300">
                <a
                  href={RESUME_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#7DD3FC] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={RESUME_PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#7DD3FC] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Footer Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {RESUME_PROFILE.name}. All rights reserved.
          </div>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="text-slate-400 hover:text-white transition-colors"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
};
