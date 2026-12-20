import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';

interface SectionLabelProps {
  index: string;
  title: string;
  meta?: string;
  /** Tone of the background this label sits on. */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Shared editorial section marker: `01 — ABOUT` on the left, contextual meta on
 * the right, sitting on a hairline that draws itself in on entry.
 */
export const SectionLabel: React.FC<SectionLabelProps> = ({
  index,
  title,
  meta,
  tone = 'light',
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const colorClass = tone === 'light' ? 'text-ink' : 'text-paper';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: EASE_OUT }}
      className={`relative flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pb-4 font-mono text-[10px] tracking-[0.14em] uppercase sm:flex-nowrap sm:text-[11px] sm:tracking-[0.16em] ${colorClass} ${className}`}
    >
      <span className="flex items-center gap-2 whitespace-nowrap">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="opacity-40">
          —
        </span>
        <span>{title}</span>
      </span>

      {meta ? (
        <span className="min-w-0 pl-2 text-right leading-[1.6] opacity-60">{meta}</span>
      ) : null}

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full bg-current opacity-15"
      />
      <motion.span
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.15, ease: EASE_OUT }}
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-current opacity-30"
      />
    </motion.div>
  );
};
