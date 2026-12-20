import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_IN_OUT, EASE_OUT } from '../lib/motion';
import { Asterisk } from './Asterisk';

interface PreloaderProps {
  /** Fired the moment the curtain starts lifting — hero animation begins here. */
  onReveal: () => void;
  /** Fired once the curtain has fully cleared and the loader can unmount. */
  onComplete: () => void;
}

/**
 * Brief editorial preloader:
 * identity → descriptor → hairline progress → clip-path curtain lift.
 * Its duration is tied to real load events (fonts + window load) with a short
 * minimum so the identity registers, and a hard cap so nobody ever waits.
 */
export const Preloader: React.FC<PreloaderProps> = ({ onReveal, onComplete }) => {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  const onRevealRef = useRef(onReveal);
  const onCompleteRef = useRef(onComplete);
  onRevealRef.current = onReveal;
  onCompleteRef.current = onComplete;

  const startedReveal = useRef(false);
  const completed = useRef(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const MIN_DURATION = 1400;
    const MAX_DURATION = 2800;
    const start = performance.now();

    let loaded = document.readyState === 'complete';
    let fontsReady = typeof document.fonts === 'undefined';
    let rafId = 0;
    let finishTimer = 0;
    let finished = false;

    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener('load', onLoad);

    if (document.fonts) {
      document.fonts.ready
        .then(() => {
          fontsReady = true;
        })
        .catch(() => {
          fontsReady = true;
        });
    }

    const finish = () => {
      if (finished) return;
      finished = true;
      setCount(100);
      // Let 100% register for a breath, then lift the curtain.
      finishTimer = window.setTimeout(() => {
        if (!startedReveal.current) {
          startedReveal.current = true;
          onRevealRef.current();
        }
        setExiting(true);
      }, 180);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / 1300, 1);
      // Ease-out approach that never quite claims completion until assets are ready.
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.min(94, Math.round(eased * 94));
      setCount((prev) => (next > prev ? next : prev));

      if ((loaded && fontsReady && elapsed >= MIN_DURATION) || elapsed >= MAX_DURATION) {
        finish();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
      window.removeEventListener('load', onLoad);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const paddedCount = String(count).padStart(3, '0');

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] flex flex-col bg-paper text-ink"
      initial={false}
      animate={{ clipPath: exiting ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: exiting ? 0.85 : 0, ease: EASE_IN_OUT }}
      onAnimationComplete={() => {
        if (exiting && !completed.current) {
          completed.current = true;
          onCompleteRef.current();
        }
      }}
    >
      <motion.div
        animate={exiting ? { y: -42, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className="relative flex h-full w-full flex-col px-5 py-6 sm:px-8 sm:py-8 lg:px-12"
      >
        {/* Top rail */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.1 }}
          className="flex items-center justify-between font-mono-meta text-[10px] tracking-[0.16em] uppercase"
        >
          <span className="inline-flex items-center gap-2">
            <Asterisk className="h-3 w-3 text-accent" />
            <span>Mithesh Priyan M</span>
          </span>
          <span className="text-stone">Portfolio — 2026</span>
        </motion.div>

        {/* Identity */}
        <div className="flex flex-1 flex-col justify-center">
          <div className="font-display text-[clamp(2.35rem,12vw,12rem)] leading-[0.84] font-black tracking-[-0.055em] uppercase sm:leading-[0.82]">
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.05, ease: EASE_OUT, delay: 0.12 }}
                className="block"
              >
                MITHESH
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.05, ease: EASE_OUT, delay: 0.22 }}
                className="block"
              >
                PRIYAN M<span className="text-accent">.</span>
              </motion.span>
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.55 }}
            className="mt-8 flex flex-col gap-1.5 font-mono-meta text-[10px] tracking-[0.16em] uppercase sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:text-[11px]"
          >
            <span>Independent Creative Web Developer</span>
            <span className="text-stone">Bengaluru, India</span>
          </motion.div>
        </div>

        {/* Hairline progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.35 }}
        >
          <div className="mb-3 flex items-end justify-between font-mono-meta text-[10px] tracking-[0.16em] uppercase">
            <span className="text-stone">Loading the experience</span>
            <span className="tabular-nums" aria-hidden="true">
              {paddedCount}
            </span>
          </div>
          <div className="relative h-px w-full overflow-hidden bg-ink/12">
            <motion.div
              className="absolute inset-0 origin-left bg-accent"
              animate={{ scaleX: count / 100 }}
              transition={{ duration: 0.3, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Accessible live percentage */}
      <span className="sr-only" aria-live="polite">
        {count}% loaded
      </span>
    </motion.div>
  );
};
