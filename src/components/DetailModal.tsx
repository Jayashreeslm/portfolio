import React, { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { CertificationItem, MilestoneItem, RESUME_PROFILE } from '../data/resumeData';
import { MilestoneArtwork } from './MilestoneArtwork';

export type ActiveModalContent =
  | { type: 'milestone'; item: MilestoneItem }
  | { type: 'certification'; item: CertificationItem }
  | { type: 'resume' }
  | null;

interface DetailModalProps {
  content: ActiveModalContent;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ content, onClose }) => {
  useEffect(() => {
    if (!content) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040812]/80 p-4 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-300/20 bg-gradient-to-br from-[#0E1A33] via-[#091326] to-[#060C1A] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/20 bg-[#060B16]/85 text-slate-200 hover:border-[#7DD3FC] hover:text-[#7DD3FC] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {content.type === 'milestone' && (
          <div>
            <div className="h-48 w-full border-b border-slate-300/15 bg-[#071124] md:h-56">
              <MilestoneArtwork theme={content.item.visualTheme} />
            </div>
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="text-[#7DD3FC] font-medium">{content.item.category}</span>
                <span aria-hidden="true">·</span>
                <span>{content.item.timeframe}</span>
                <span aria-hidden="true">·</span>
                <span>{content.item.location}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
                {content.item.title}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{content.item.organization}</p>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                {content.item.summary}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-slate-300/15 pt-5">
                {content.item.highlights.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                    <span className="font-mono-tabular mt-0.5 text-xs text-[#7DD3FC]">
                      0{i + 1}.
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {content.type === 'certification' && (
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-[#7DD3FC] font-medium">Verified Certification</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{content.item.date}</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
              {content.item.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-300">{content.item.issuer}</p>
            <p className="mt-4 border-t border-slate-300/15 pt-4 text-base leading-relaxed text-slate-300">
              {content.item.detail}
            </p>
          </div>
        )}

        {content.type === 'resume' && (
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-300/15 px-6 py-4 pr-16">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {RESUME_PROFILE.name} — Curriculum Vitae
                </h3>
                <p className="text-xs text-slate-400">
                  {RESUME_PROFILE.education.degree} · {RESUME_PROFILE.education.institution}
                </p>
              </div>
              <a
                href={RESUME_PROFILE.resumePdfUrl}
                download="Jayashree_S_Resume.pdf"
                className="metallic-cta inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
            <div className="h-[68vh] w-full bg-[#071124]">
              <iframe
                src={RESUME_PROFILE.resumePdfUrl}
                title="Jayashree S Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
