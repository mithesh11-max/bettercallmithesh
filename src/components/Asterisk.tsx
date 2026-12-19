import React from 'react';

/** Six-spoke brand asterisk — the recurring mark of the portfolio's identity. */
export const Asterisk: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <g stroke="currentColor" strokeWidth="4.2" strokeLinecap="round">
      <path d="M20 4v32" />
      <path d="M6.14 12l27.72 16" />
      <path d="M33.86 12L6.14 28" />
    </g>
  </svg>
);
