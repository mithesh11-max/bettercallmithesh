import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SplitRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  accentWord?: string;
  accentClassName?: string;
  delay?: number;
  immediate?: boolean;
}

export const SplitReveal: React.FC<SplitRevealProps> = ({
  lines,
  className = '',
  lineClassName = '',
  accentWord,
  accentClassName = 'text-[#FF4B26]',
  delay = 0,
  immediate = false,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={className}>
      {lines.map((line, index) => {
        const hasAccent = accentWord && line.includes(accentWord);
        const parts = hasAccent ? line.split(accentWord!) : [line];

        if (prefersReducedMotion) {
          return (
            <div key={index} className={lineClassName}>
              {hasAccent ? (
                <>
                  {parts[0]}
                  <span className={accentClassName}>{accentWord}</span>
                  {parts[1]}
                </>
              ) : (
                line
              )}
            </div>
          );
        }

        return (
          <div key={index} className="overflow-hidden">
            <motion.div
              initial={{ y: '108%', opacity: 0 }}
              animate={immediate ? { y: '0%', opacity: 1 } : undefined}
              whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.78,
                delay: delay + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={lineClassName}
            >
              {hasAccent ? (
                <>
                  {parts[0]}
                  <span className={accentClassName}>{accentWord}</span>
                  {parts[1]}
                </>
              ) : (
                line
              )}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};
