import React from 'react';
import { Asterisk } from './Asterisk';

interface RotatingBadgeProps {
  className?: string;
}

/** Small rotating seal overlapping the portrait — a restrained kinetic accent. */
export const RotatingBadge: React.FC<RotatingBadgeProps> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none relative flex h-28 w-28 items-center justify-center rounded-full border border-ink/10 bg-paper text-ink shadow-[0_18px_40px_-18px_rgba(17,16,14,0.35)] sm:h-32 sm:w-32 ${className}`}
  >
    <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow">
      <defs>
        <path
          id="badge-orbit"
          d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
        />
      </defs>
      <text
        fill="currentColor"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '8.4px',
          letterSpacing: '0.17em',
          textTransform: 'uppercase',
        }}
      >
        <textPath href="#badge-orbit" startOffset="0%">
          AVAILABLE FOR PROJECTS • BENGALURU •
        </textPath>
      </text>
    </svg>
    <Asterisk className="h-7 w-7 text-accent sm:h-8 sm:w-8" />
  </div>
);
