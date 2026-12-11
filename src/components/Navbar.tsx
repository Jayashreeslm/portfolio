import React from 'react';
import { FileText } from 'lucide-react';
import { useLenisScroll } from './LenisScrollWrapper';

interface NavbarProps {
  onOpenResume: () => void;
}

/**
 * Bold Transparent 3-Zone Header:
 * [Bold Jayashree Logo] — [4 crisp single-line nav links] — [1 metallic action]
 */
export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { scrollTo } = useLenisScroll();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const offset = targetId === '#hero' || targetId === '#about' ? 0 : -76;
    scrollTo(targetId, offset);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-transparent">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-5 md:px-10 md:py-6">
        {/* Zone 1: Bold Transparent Wordmark Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="metallic-sheen-text font-display text-2xl font-extrabold tracking-[-0.03em] whitespace-nowrap shrink-0 drop-shadow-[0_2px_10px_rgba(6,11,22,0.55)] md:text-[28px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7DD3FC]"
        >
          Jayashree
        </a>

        {/* Zone 2: 4 bold single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-tight text-slate-200"
        >
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, '#about')}
            className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#7DD3FC] after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            About
          </a>
          <a
            href="#experience"
            onClick={(e) => handleNavClick(e, '#experience')}
            className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#7DD3FC] after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Experience
          </a>
          <a
            href="#resume"
            onClick={(e) => handleNavClick(e, '#resume')}
            className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#7DD3FC] after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Credentials
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#7DD3FC] after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200/35 bg-transparent px-4 py-2 text-xs font-bold tracking-tight text-white hover:border-[#7DD3FC] hover:text-[#BAE6FD] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
          >
            <FileText className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
            <span>Resume PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};
