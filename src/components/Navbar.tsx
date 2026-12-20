import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT, NAV_ITEMS } from '../data/portfolioData';
import { EASE_IN_OUT, EASE_OUT } from '../lib/motion';
import { Asterisk } from './Asterisk';

type Theme = 'light' | 'dark';

interface NavbarProps {
  introDone: boolean;
  onNavigate?: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ introDone, onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  /* ------------------------------------------------ */
  /*  Scroll state: compact header, theme, active link */
  /* ------------------------------------------------ */
  useEffect(() => {
    let ticking = false;

    const measure = () => {
      ticking = false;
      setScrolled(window.scrollY > 36);

      // Theme under the header line.
      const probeY = 76;
      let nextTheme: Theme = 'light';
      document.querySelectorAll<HTMLElement>('[data-nav-theme]').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          nextTheme = el.dataset.navTheme === 'dark' ? 'dark' : 'light';
        }
      });
      setTheme(nextTheme);

      // Active section nearest the reading line.
      const readingLine = window.innerHeight * 0.42;
      let active = '';
      NAV_ITEMS.forEach((item) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= readingLine) active = item.id;
      });
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) active = 'contact';
      setActiveSection(active);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  /* ------------------------------------------------ */
  /*  Mobile menu: scroll lock, inert background, Esc  */
  /* ------------------------------------------------ */
  const closeMenu = useCallback(() => {
    setMobileOpen(false);
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    wasOpenRef.current = true;
    const main = document.getElementById('main-content');
    const footer = document.getElementById('site-footer');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const firstLink = overlayRef.current?.querySelector<HTMLElement>('a');
      firstLink?.focus({ preventScroll: true });
    }, 260);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      document.body.style.overflow = '';
    };
  }, [mobileOpen, closeMenu]);

  const scrollToSection = (id: string) => {
    const wasOpen = mobileOpen;
    setMobileOpen(false);
    document.body.style.overflow = '';
    if (onNavigate && window.location.pathname !== '/') {
      const go = () => onNavigate(`/#${id}`);
      if (wasOpen) window.setTimeout(go, 90);
      else go();
      return;
    }
    const run = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    };
    if (wasOpen) {
      window.setTimeout(run, 90);
    } else {
      run();
    }
  };

  const scrollToTop = () => {
    setMobileOpen(false);
    if (onNavigate && window.location.pathname !== '/') {
      onNavigate('/');
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const isDark = mobileOpen || theme === 'dark';

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { y: -22, opacity: 0 }}
        animate={introDone ? { y: 0, opacity: 1 } : { y: -22, opacity: 0 }}
        transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.05 }}
        style={{ pointerEvents: introDone ? 'auto' : 'none' }}
        className={`fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color,color,backdrop-filter] duration-500 ${isDark ? 'text-paper' : 'text-ink'
          } ${scrolled && !mobileOpen
            ? isDark
              ? 'border-b border-paper/10 bg-ink/80 backdrop-blur-md'
              : 'border-b border-ink/10 bg-paper/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
          }`}
      >
        {/* Reading progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
          className="absolute top-0 right-0 left-0 h-[2px] origin-left bg-accent"
        />

        <div
          className={`mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 transition-[padding] duration-500 sm:px-8 lg:px-12 ${scrolled ? 'py-3' : 'py-4 sm:py-5'
            }`}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Mithesh Priyan M — back to top"
            className="group flex shrink-0 items-center gap-2.5 text-left"
          >
            <Asterisk className="h-4 w-4 shrink-0 text-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90" />
            <span className="font-display text-[12px] leading-none font-black tracking-[0.08em] uppercase sm:text-[13px]">
              Mithesh Priyan M
            </span>
          </button>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
          >
            <ul className="flex items-center gap-5 2xl:gap-7">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`/#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className="group relative inline-block py-1 text-[11px] font-medium tracking-[0.14em] uppercase"
                    >
                      <span className="relative block h-[12px] overflow-hidden leading-[12px]">
                        <span
                          className={`block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full ${isActive ? 'text-current' : 'text-current/60 group-hover:text-current'
                            }`}
                        >
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 block translate-y-full text-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                        >
                          {item.label}
                        </span>
                      </span>

                      {isActive && (
                        <motion.span
                          layoutId="nav-active-line"
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-0 h-[2px] w-full bg-accent"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 32 }
                          }
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <span aria-hidden="true" className="h-4 w-px bg-current opacity-20" />

            <a
              href={CONTACT.whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 ${isDark
                  ? 'bg-paper text-ink hover:bg-accent hover:text-white'
                  : 'bg-ink text-paper hover:bg-accent hover:text-white'
                }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </nav>

          {/* Tablet / mobile controls */}
          <div className="flex items-center gap-3 xl:hidden">
            <a
              href={CONTACT.whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 sm:inline-flex ${isDark
                  ? 'bg-paper text-ink hover:bg-accent hover:text-white'
                  : 'bg-ink text-paper hover:bg-accent hover:text-white'
                }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (mobileOpen ? closeMenu() : setMobileOpen(true))}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className={`relative z-[110] flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${isDark
                  ? 'border-paper/20 text-paper hover:border-accent'
                  : 'border-ink/20 text-ink hover:border-accent'
                }`}
            >
              <span className="relative block h-[11px] w-[18px]" aria-hidden="true">
                <span
                  className={`absolute top-0 left-0 h-px w-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileOpen ? 'translate-y-[5px] rotate-45' : ''
                    }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileOpen ? '-translate-y-[5px] -rotate-45' : ''
                    }`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-screen mobile / tablet menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-overlay"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={prefersReducedMotion ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { clipPath: 'inset(0% 0% 0% 0%)' }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.2 } }
                : {
                  clipPath: 'inset(0% 0% 100% 0%)',
                  transition: { duration: 0.5, ease: EASE_IN_OUT },
                }
            }
            transition={{ duration: 0.68, ease: EASE_IN_OUT }}
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-ink px-5 pt-20 pb-[max(2rem,env(safe-area-inset-bottom))] text-paper sm:px-8 sm:pt-24 xl:hidden"
          >
            {/* Faint editorial column guides */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(243,239,231,0.05) 1px, transparent 1px)',
                backgroundSize: '25% 100%',
              }}
            />

            <nav aria-label="Site sections" className="relative flex-1">
              <ul className="border-t border-paper/12">
                {NAV_ITEMS.map((item, idx) => (
                  <li key={item.id} className="overflow-hidden border-b border-paper/12">
                    <motion.div
                      initial={prefersReducedMotion ? false : { y: '114%' }}
                      animate={{ y: '0%' }}
                      transition={{
                        duration: 0.85,
                        ease: EASE_OUT,
                        delay: prefersReducedMotion ? 0 : 0.16 + idx * 0.05,
                      }}
                    >
                      <a
                        href={`/#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.id);
                        }}
                        className="group flex items-baseline justify-between gap-4 py-2.5 sm:py-3.5"
                      >
                        <span className="font-display text-[clamp(1.6rem,4.8vh,3rem)] leading-[0.95] font-bold tracking-[-0.04em] uppercase transition-[color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:text-accent">
                          {item.label}
                        </span>
                        <span className="font-mono-meta text-[10px] tracking-[0.16em] text-fog transition-colors duration-300 group-hover:text-accent">
                          {item.number}
                        </span>
                      </a>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT, delay: prefersReducedMotion ? 0 : 0.5 }}
              className="relative mt-8 grid gap-6 border-t border-paper/12 pt-6 sm:grid-cols-2 sm:items-end"
            >
              <div className="space-y-2">
                <p className="font-mono-meta text-[10px] tracking-[0.16em] text-fog uppercase">
                  Direct line
                </p>
                <a
                  href={CONTACT.phoneHref}
                  className="block font-display text-xl font-bold transition-colors hover:text-accent"
                >
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href={CONTACT.emailHref}
                  className="block text-sm break-all text-fog transition-colors hover:text-paper"
                >
                  {CONTACT.email}
                </a>
              </div>

              <div className="flex flex-col gap-3 sm:items-end">
                <a
                  href={CONTACT.whatsappGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:bg-paper hover:text-ink"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <p className="font-mono-meta text-[10px] tracking-[0.14em] text-fog uppercase">
                  Bengaluru, India · Available for select projects
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
