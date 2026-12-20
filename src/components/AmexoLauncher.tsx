import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { EASE_OUT } from '../lib/motion';
import { AmexoChat } from './AmexoChat';

interface AmexoLauncherProps {
  /** Only appears once the preloader / intro has handed over. */
  ready: boolean;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Floating AMEXO entry point. Appears after the hero, opens a bottom-right
 * dialog on desktop and a bottom sheet on mobile, shares the same live
 * conversation as the main AMEXO section, and handles scroll lock, Escape,
 * backdrop dismissal, focus trapping and focus restoration.
 */
export const AmexoLauncher: React.FC<AmexoLauncherProps> = ({ ready }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [sectionInView, setSectionInView] = useState(false);
  const [open, setOpen] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  /* Show after the hero has been scrolled past */
  useEffect(() => {
    if (!ready) return;

    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.55);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ready]);

  /* Yield to the inline AMEXO section so the orb never covers its composer */
  useEffect(() => {
    const section = document.getElementById('amexo');
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setSectionInView(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [ready]);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  /* Dialog: scroll lock, inert background, focus trap, Escape */
  useEffect(() => {
    if (!open) return;

    wasOpenRef.current = true;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const main = document.getElementById('main-content');
    const footer = document.getElementById('site-footer');
    const header = document.querySelector('header');

    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    header?.setAttribute('inert', '');

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(
      () => {
        const input = dialogRef.current?.querySelector<HTMLTextAreaElement | HTMLInputElement>(
          'textarea, input'
        );
        input?.focus({ preventScroll: true });
      },
      prefersReducedMotion ? 0 : 200
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.getAttribute('aria-hidden') !== 'true'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeEl = document.activeElement;

      if (event.shiftKey) {
        if (activeEl === first || activeEl === dialog || !dialog.contains(activeEl)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeEl === last || activeEl === dialog || !dialog.contains(activeEl)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      header?.removeAttribute('inert');
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close, prefersReducedMotion]);

  /* Restore focus to the launcher after closing */
  useEffect(() => {
    if (open || !wasOpenRef.current) return;
    wasOpenRef.current = false;

    const target =
      previousFocusRef.current && document.contains(previousFocusRef.current)
        ? previousFocusRef.current
        : launcherRef.current;

    const frame = requestAnimationFrame(() => target?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const showLauncherButton = visible && !sectionInView;

  return (
    <>
      {/* Floating trigger */}
      <div className="pointer-events-none fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[70] sm:right-7 sm:bottom-7">
        <AnimatePresence>
          {showLauncherButton ? (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
              animate={
                open
                  ? prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 10, scale: 0.86 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.8 }}
              className="pointer-events-auto"
            >
              <button
                ref={launcherRef}
                type="button"
                onClick={() => setOpen(true)}
                tabIndex={open ? -1 : 0}
                aria-label="Open AMEXO digital assistant"
                aria-haspopup="dialog"
                aria-expanded={open}
                data-cursor="pointer"
                className="group flex items-center gap-3 rounded-full border border-paper/15 bg-ink p-2 text-paper shadow-[0_22px_60px_-16px_rgba(17,16,14,0.7)] transition-colors duration-300 hover:border-accent/60 sm:pr-5"
              >
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="amexo-orb amexo-orb-spin absolute inset-0"
                  />
                  <Sparkles
                    aria-hidden="true"
                    className="relative z-10 h-4 w-4 text-white drop-shadow-[0_1px_4px_rgba(17,16,14,0.55)]"
                  />
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block font-mono-meta text-[8px] tracking-[0.16em] text-paper/55 uppercase">
                    Digital assistant
                  </span>
                  <span className="block font-display text-[13px] leading-tight font-bold tracking-[0.03em] uppercase">
                    Ask AMEXO
                  </span>
                </span>
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Dialog */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              key="amexo-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              onClick={close}
              className="fixed inset-0 z-[120] bg-ink/60 backdrop-blur-[3px]"
            />

            <motion.div
              key="amexo-dialog"
              ref={dialogRef}
              data-amexo-dialog
              role="dialog"
              aria-modal="true"
              aria-label="AMEXO digital assistant"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 44, scale: 0.97 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.45, ease: EASE_OUT }}
              className="fixed inset-x-0 bottom-0 z-[130] flex h-[82dvh] max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-ink/10 bg-paper-soft text-ink shadow-[0_40px_120px_-30px_rgba(0,0,0,0.65)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[600px] sm:max-h-[84svh] sm:w-[424px] sm:rounded-3xl"
            >
              {/* Mobile sheet grabber */}
              <div
                aria-hidden="true"
                className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-ink/15 sm:hidden"
              />
              <AmexoChat variant="compact" showInlineSuggestions onClose={close} />
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
};
