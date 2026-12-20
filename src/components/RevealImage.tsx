import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';

interface RevealImageProps {
  src: string;
  alt: string;
  aspectClassName: string;
  className?: string;
  imageClassName?: string;
  delay?: number;
  priority?: boolean;
  amount?: number;
}

/**
 * Cinematic scroll-scrubbed image reveal:
 * clip-path curtain lifts on entry while the image glides smoothly with scroll depth
 * on both desktop and mobile viewports.
 */
export const RevealImage: React.FC<RevealImageProps> = ({
  src,
  alt,
  aspectClassName,
  className = '',
  imageClassName = '',
  delay = 0,
  priority = false,
  amount = 0.06,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const innerY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const frameScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.96, 1, 0.985]);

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
      ref={frameRef}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      style={{ scale: frameScale }}
      className={`relative overflow-hidden bg-ink-soft ${aspectClassName} ${className}`}
    >
      <motion.div
        variants={{
          hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
          show: {
            clipPath: 'inset(0% 0% 0% 0%)',
            transition: { duration: 1.05, ease: EASE_OUT, delay },
          },
        }}
        className="absolute inset-0"
      >
        <motion.div
          variants={{
            hidden: { scale: 1.14 },
            show: {
              scale: 1,
              transition: { duration: 1.55, ease: EASE_OUT, delay },
            },
          }}
          style={{ y: innerY }}
          className="h-[108%] w-full -mt-[4%]"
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
