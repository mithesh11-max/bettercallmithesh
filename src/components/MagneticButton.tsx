import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
  strength?: number;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  ariaLabel?: string;
  cursorText?: string;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * Subtle magnetic pull for primary actions. Movement is tiny (max ~10px),
 * springs back on leave, and is fully disabled for reduced motion / touch.
 */
export const MagneticButton: React.FC<MagneticProps> = ({
  children,
  className = '',
  wrapperClassName = 'inline-flex',
  strength = 0.22,
  href,
  target,
  rel,
  onClick,
  ariaLabel,
  cursorText,
  type = 'button',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.55 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.55 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    // Clamp so large buttons never travel far.
    x.set(Math.max(-12, Math.min(12, offsetX * strength)));
    y.set(Math.max(-9, Math.min(9, offsetY * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content = href ? (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      aria-label={ariaLabel}
      data-cursor="pointer"
      data-cursor-text={cursorText}
      className={className}
    >
      {children}
    </a>
  ) : (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      data-cursor="pointer"
      data-cursor-text={cursorText}
      className={className}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.2 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={wrapperClassName}
    >
      {content}
    </motion.div>
  );
};
