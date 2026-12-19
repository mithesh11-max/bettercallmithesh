import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';

interface RevealImageProps {
  src: string;
  alt: string;
  /** Aspect-ratio utility, e.g. `aspect-[16/10]`. */
  aspectClassName: string;
  className?: string;
  imageClassName?: string;
  delay?: number;
  priority?: boolean;
  amount?: number;
}

/**
 * Cinematic image reveal: a clip-path curtain lifts from the bottom while the
 * image settles from a slight zoom. Parent `group` drives the gentle hover zoom.
 *
 * The in-view observer sits on the unclipped frame: an element clipped to zero
 * height never intersects, so observing the clipped layer itself would stall.
 */
export const RevealImage: React.FC<RevealImageProps> = ({
  src,
  alt,
  aspectClassName,
  className = '',
  imageClassName = '',
  delay = 0,
  priority = false,
  amount = 0.12,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={`relative overflow-hidden bg-ink-soft ${aspectClassName} ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          className={`h-full w-full object-cover object-left-top ${imageClassName}`}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      className={`relative overflow-hidden bg-ink-soft ${aspectClassName} ${className}`}
    >
      <motion.div
        variants={{
          hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
          show: {
            clipPath: 'inset(0% 0% 0% 0%)',
            transition: { duration: 1.15, ease: EASE_OUT, delay },
          },
        }}
        className="absolute inset-0"
      >
        <motion.div
          variants={{
            hidden: { scale: 1.16 },
            show: {
              scale: 1,
              transition: { duration: 1.75, ease: EASE_OUT, delay },
            },
          }}
          className="h-full w-full"
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            className={`h-full w-full object-cover object-left-top transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${imageClassName}`}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
