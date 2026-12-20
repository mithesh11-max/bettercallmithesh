import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';

interface SplitRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  lineClassNames?: string[];
  /** Word (case & punctuation insensitive) that receives the serif accent treatment. */
  accentWord?: string;
  accentClassName?: string;
  delay?: number;
  /** Per-word stagger in seconds. */
  stagger?: number;
  /** Animate on mount (gated by `active`) instead of on scroll into view. */
  immediate?: boolean;
  active?: boolean;
  amount?: number;
  id?: string;
}

/**
 * Editorial word-mask reveal.
 * Every word rises out of its own overflow mask — no generic opacity fades.
 * The accent word gets a slower, slightly rotated + scaled settle for emphasis.
 *
 * The in-view / mount trigger lives on the unclipped root and propagates the
 * `hidden` → `show` variant to each word. (Observing a word that sits
 * translated outside its overflow-hidden mask never intersects, because
 * IntersectionObserver clips against ancestor overflow.)
 */
export const SplitReveal: React.FC<SplitRevealProps> = ({
  lines,
  className = '',
  lineClassName = '',
  lineClassNames,
  accentWord,
  accentClassName = 'serif-accent text-accent',
  delay = 0,
  stagger = 0.05,
  immediate = false,
  active = true,
  amount = 0.12,
  id,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const normalizedAccent = accentWord?.replace(/[^a-zA-Z]/g, '').toLowerCase();

  const isAccent = (word: string) =>
    Boolean(normalizedAccent) &&
    word.replace(/[^a-zA-Z]/g, '').toLowerCase() === normalizedAccent;

  if (prefersReducedMotion) {
    return (
      <span id={id} className={`block ${className}`}>
        {lines.map((line, lineIndex) => (
          <span
            key={lineIndex}
            className={`block ${lineClassName} ${lineClassNames?.[lineIndex] ?? ''}`}
          >
            {line.split(' ').map((word, wordIndex, arr) => (
              <React.Fragment key={wordIndex}>
                <span className={isAccent(word) ? accentClassName : undefined}>{word}</span>
                {wordIndex < arr.length - 1 ? ' ' : null}
              </React.Fragment>
            ))}
          </span>
        ))}
      </span>
    );
  }

  let wordIndex = 0;

  return (
    <motion.span
      id={id}
      className={`block ${className}`}
      initial="hidden"
      animate={immediate ? (active ? 'show' : 'hidden') : undefined}
      whileInView={immediate ? undefined : 'show'}
      viewport={immediate ? undefined : { once: true, amount }}
    >
      {lines.map((line, lineIndex) => {
        const words = line.split(' ');
        return (
          <span
            key={lineIndex}
            className={`block ${lineClassName} ${lineClassNames?.[lineIndex] ?? ''}`}
          >
            {words.map((word, wi) => {
              const accent = isAccent(word);
              const currentIndex = wordIndex++;
              const hidden = {
                y: '118%',
                rotate: accent ? 3.5 : 0,
                scale: accent ? 0.92 : 1,
              };
              const show = {
                y: '0%',
                rotate: 0,
                scale: 1,
                transition: {
                  duration: accent ? 1.1 : 0.92,
                  ease: EASE_OUT,
                  delay: delay + currentIndex * stagger,
                },
              };

              return (
                <React.Fragment key={wi}>
                  <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] pr-[0.06em] -mr-[0.06em] align-bottom">
                    <motion.span
                      variants={{ hidden, show }}
                      className={`inline-block origin-bottom-left will-change-transform ${
                        accent ? accentClassName : ''
                      }`}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {wi < words.length - 1 ? ' ' : null}
                </React.Fragment>
              );
            })}
          </span>
        );
      })}
    </motion.span>
  );
};
