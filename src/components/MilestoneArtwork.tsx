import React from 'react';
import { MilestoneItem } from '../data/resumeData';

interface MilestoneArtworkProps {
  theme: MilestoneItem['visualTheme'];
}

/**
 * Custom architectural 2.5D geometric SVG visuals with brushed metallic silver
 * and calm ice-blue accents over a deep midnight-blue gradient.
 */
export const MilestoneArtwork: React.FC<MilestoneArtworkProps> = ({ theme }) => {
  switch (theme) {
    case 'cyber':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-cyber" x1="0" y1="0" x2="360" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#071124" />
              <stop offset="100%" stopColor="#0D1E3E" />
            </linearGradient>
            <linearGradient id="metal-cyber" x1="136" y1="34" x2="224" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="50%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#bg-cyber)" />
          <g opacity="0.22" stroke="#CBD5E1" strokeWidth="0.75">
            <circle cx="180" cy="90" r="66" strokeDasharray="4 4" />
            <circle cx="180" cy="90" r="46" />
            <circle cx="180" cy="90" r="26" strokeDasharray="2 3" />
            <line x1="60" y1="90" x2="300" y2="90" />
            <line x1="180" y1="16" x2="180" y2="164" />
          </g>
          <path
            d="M180 34L224 54V92C224 120 205 141 180 150C155 141 136 120 136 92V54L180 34Z"
            stroke="url(#metal-cyber)"
            strokeWidth="1.75"
            fill="#7DD3FC"
            fillOpacity="0.09"
          />
          <path
            d="M180 54L206 66V90C206 108 195 122 180 128C165 122 154 108 154 90V66L180 54Z"
            stroke="#E2E8F0"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <circle cx="180" cy="90" r="5" fill="#7DD3FC" />
        </svg>
      );

    case 'hackathon':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-hack" x1="0" y1="0" x2="360" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#071124" />
              <stop offset="100%" stopColor="#0F2347" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#bg-hack)" />
          <g stroke="#CBD5E1" strokeOpacity="0.16" strokeWidth="1">
            <line x1="70" y1="45" x2="155" y2="95" />
            <line x1="155" y1="95" x2="230" y2="48" />
            <line x1="230" y1="48" x2="292" y2="118" />
            <line x1="155" y1="95" x2="205" y2="142" />
            <line x1="205" y1="142" x2="292" y2="118" />
            <line x1="70" y1="45" x2="92" y2="134" />
            <line x1="92" y1="134" x2="155" y2="95" />
          </g>
          <path
            d="M70 45L155 95L230 48L292 118"
            stroke="#7DD3FC"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="70" cy="45" r="5" fill="#071124" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="155" cy="95" r="7" fill="#7DD3FC" />
          <circle cx="230" cy="48" r="5" fill="#071124" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="292" cy="118" r="5" fill="#071124" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="205" cy="142" r="4" fill="#CBD5E1" fillOpacity="0.45" />
          <circle cx="92" cy="134" r="4" fill="#CBD5E1" fillOpacity="0.45" />
        </svg>
      );

    case 'award':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-award" x1="0" y1="0" x2="360" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#071124" />
              <stop offset="100%" stopColor="#0C1C3A" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#bg-award)" />
          <polygon
            points="180,22 252,64 252,140 180,162 108,140 108,64"
            stroke="#CBD5E1"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <polygon
            points="180,38 232,68 232,126 180,148 128,126 128,68"
            stroke="#7DD3FC"
            strokeWidth="1.6"
            fill="#7DD3FC"
            fillOpacity="0.08"
          />
          <polygon
            points="180,58 206,74 206,108 180,124 154,108 154,74"
            stroke="#E2E8F0"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <line x1="180" y1="22" x2="180" y2="162" stroke="#7DD3FC" strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      );

    case 'coders':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-coders" x1="0" y1="0" x2="360" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#071124" />
              <stop offset="100%" stopColor="#0E2042" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#bg-coders)" />
          <g stroke="#CBD5E1" strokeOpacity="0.14" strokeWidth="1">
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`v-${i}`} x1={60 + i * 40} y1="24" x2={60 + i * 40} y2="156" />
            ))}
            {Array.from({ length: 4 }).map((_, i) => (
              <line key={`h-${i}`} x1="48" y1={36 + i * 36} x2="312" y2={36 + i * 36} />
            ))}
          </g>
          <path
            d="M142 66L110 90L142 114"
            stroke="#7DD3FC"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M218 66L250 90L218 114"
            stroke="#7DD3FC"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="194"
            y1="56"
            x2="166"
            y2="124"
            stroke="#E2E8F0"
            strokeOpacity="0.75"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'symposium':
      return (
        <svg viewBox="0 0 360 180" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bg-symp" x1="0" y1="0" x2="360" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#071124" />
              <stop offset="100%" stopColor="#0B1B38" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#bg-symp)" />
          <path
            d="M36 90 C84 36, 132 144, 180 90 C228 36, 276 144, 324 90"
            stroke="#7DD3FC"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M36 90 C84 56, 132 124, 180 90 C228 56, 276 124, 324 90"
            stroke="#E2E8F0"
            strokeOpacity="0.38"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M36 90 C84 74, 132 106, 180 90 C228 74, 276 106, 324 90"
            stroke="#94A3B8"
            strokeOpacity="0.2"
            strokeWidth="1"
            fill="none"
          />
          <line x1="36" y1="90" x2="324" y2="90" stroke="#CBD5E1" strokeOpacity="0.12" strokeDasharray="3 4" />
        </svg>
      );
  }
};
