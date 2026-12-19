import type { Transition, Variants } from 'framer-motion';

/** Signature expo-out curve used for every entrance and reveal. */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Symmetric in-out curve used for wipes, clip-paths and state swaps. */
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

/** Soft overshoot-free spring used for product-like surfaces (AMEXO panel). */
export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 32,
  mass: 0.9,
};

export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;

/** Standard parent → child stagger container. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

/** Standard masked / lifted rise used for supporting elements. */
export const riseUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: EASE_OUT },
  },
};

/** Horizontal rule that draws in from the left. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 1.05, ease: EASE_OUT },
  },
};
