import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { CONTACT, NAV_ITEMS } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export const Navbar: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const scrollToTop = () => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#101010]/88 backdrop-blur-md border-b border-[#292929]/90 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        {/* Understated Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[#FF4B26] z-[60]"
        />

        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Left */}
          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="pointer"
            className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4B26]"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#FF4B26] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-display text-sm sm:text-[15px] font-semibold tracking-[0.06em] text-[#F5F3EE] uppercase">
              MITHESH PRIYAN M
            </span>
          </button>

          {/* Desktop Navigation Right */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-7">
            <ul className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      data-cursor="pointer"
                      className={`relative py-1 text-[12px] font-medium tracking-[0.12em] uppercase transition-colors duration-200 ${
                        isActive ? 'text-[#FFFFFF]' : 'text-[#B8B8B2] hover:text-[#FFFFFF]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#FF4B26]"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="h-4 w-px bg-[#292929]" aria-hidden="true" />

            <a
              href={CONTACT.phoneHref}
              data-cursor="pointer"
              className="font-mono-meta text-[12px] tracking-[0.04em] text-[#B8B8B2] transition-colors hover:text-[#FFFFFF]"
            >
              {CONTACT.phoneDisplay}
            </a>

            <MagneticButton
              href={CONTACT.whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              cursorText="CHAT"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F3EE] px-4 py-2 text-[12px] font-semibold tracking-[0.08em] text-[#101010] uppercase transition-colors duration-200 hover:bg-[#FF4B26] hover:text-[#FFFFFF]"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>
          </nav>

          {/* Tablet / Mobile Controls */}
          <div className="flex items-center gap-3 xl:hidden">
            <a
              href={CONTACT.whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#F5F3EE] px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#101010] uppercase transition-colors hover:bg-[#FF4B26] hover:text-[#FFFFFF]"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#101010]/90 text-[#F5F3EE] transition-colors hover:border-[#FF4B26]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#101010] px-6 pt-24 pb-8 overflow-y-auto xl:hidden"
          >
            <nav aria-label="Mobile Menu">
              <ul className="divide-y divide-[#292929] border-t border-b border-[#292929]">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="flex items-baseline justify-between py-4 text-[#F5F3EE] transition-colors hover:text-[#FF4B26]"
                    >
                      <span className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                        {item.label}
                      </span>
                      <span className="font-mono-meta text-xs text-[#B8B8B2]">{item.number}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 space-y-5">
              <div className="flex flex-col gap-2">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 font-mono-meta text-sm text-[#F5F3EE] hover:text-[#FF4B26]"
                >
                  <Phone className="h-4 w-4 text-[#FF4B26]" aria-hidden="true" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT.emailHref}
                  className="text-sm text-[#B8B8B2] hover:text-[#FFFFFF]"
                >
                  {CONTACT.email}
                </a>
              </div>

              <a
                href={CONTACT.whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF4B26] px-6 py-4 text-sm font-semibold tracking-[0.08em] text-[#FFFFFF] uppercase"
              >
                <span>LET&apos;S TALK</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
