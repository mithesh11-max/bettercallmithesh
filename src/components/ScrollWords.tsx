import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface ScrollWordsProps {
  text: string;
  className?: string;
  accentWord?: string;
  accentClassName?: string;
}

interface WordProps {
  children: React.ReactNode;
  progress: MotionValue<number>;
  index: number;
  total: number;
  accent: boolean;
  accentClassName: string;
}

const ScrollWord: React.FC<WordProps> = ({
  children,
  progress,
  index,
  total,
  accent,
  accentClassName,
}) => {
  const start = (index / Math.max(total, 1)) * 0.78;
  const end = Math.min(1, start + 0.24);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block will-change-[opacity] ${accent ? accentClassName : ''}`}
    >
      {children}
    </motion.span>
  );
};

/**
 * Scroll-linked editorial statement — words illuminate one after another as
 * the sentence passes through the viewport. Purely transform/opacity driven.
 */
export const ScrollWords: React.FC<ScrollWordsProps> = ({
  text,
  className = '',
  accentWord,
  accentClassName = 'serif-accent text-accent',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');
  const normalizedAccent = accentWord?.replace(/[^a-zA-Z]/g, '').toLowerCase();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'end 0.55'],
  });

  if (prefersReducedMotion) {
    return (
      <p className={className} aria-label={text}>
        {words.map((word, i) => {
          const accent =
            Boolean(normalizedAccent) &&
            word.replace(/[^a-zA-Z]/g, '').toLowerCase() === normalizedAccent;
          return (
            <React.Fragment key={i}>
              <span className={accent ? accentClassName : undefined}>{word}</span>
              {i < words.length - 1 ? ' ' : null}
            </React.Fragment>
          );
        })}
      </p>
    );
  }

  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const accent =
            Boolean(normalizedAccent) &&
            word.replace(/[^a-zA-Z]/g, '').toLowerCase() === normalizedAccent;
          return (
            <React.Fragment key={i}>
              <ScrollWord
                progress={scrollYProgress}
                index={i}
                total={words.length}
                accent={accent}
                accentClassName={accentClassName}
              >
                {word}
              </ScrollWord>
              {i < words.length - 1 ? ' ' : null}
            </React.Fragment>
          );
        })}
      </span>
    </p>
  );
};
