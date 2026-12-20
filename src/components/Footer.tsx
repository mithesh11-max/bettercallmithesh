import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, ChevronDown } from 'lucide-react';
import { CONTACT, NAV_ITEMS } from '../data/portfolioData';
import { POPULAR_SEARCH_GROUPS } from '../data/seoPages';
import { Asterisk } from './Asterisk';
import { SplitReveal } from './SplitReveal';

interface FooterProps {
  onNavigate?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const [openFooterGroup, setOpenFooterGroup] = useState<string>('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const navigateOrScroll = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
      return;
    }
    const id = target.replace(/^\/?#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateOrScroll(path);
  };

  return (
    <footer
      id="site-footer"
      data-nav-theme="dark"
      className="relative overflow-hidden border-t border-paper/10 bg-ink pt-16 text-paper sm:pt-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Upper information grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-paper/12 pb-12 sm:pb-14 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <Asterisk className="h-4 w-4 text-accent" />
              <span className="font-mono-meta text-[10px] tracking-[0.16em] text-paper/45 uppercase">
                Portfolio — 2026
              </span>
            </div>

            <div className="mt-5 font-display text-2xl leading-none font-black tracking-[-0.02em] uppercase sm:text-[1.75rem]">
              Mithesh Priyan M
            </div>
            <div className="mt-3 font-mono-meta text-[10px] tracking-[0.16em] text-accent uppercase">
              Independent Creative Web Developer
            </div>
            <p className="mt-3 text-sm tracking-[0.04em] text-paper/55 uppercase">
              Designing and developing digital experiences.
            </p>
            <p className="mt-1.5 font-mono-meta text-[10px] tracking-[0.14em] text-paper/40 uppercase">
              Bengaluru, India
            </p>
          </div>

          {/* Section navigation */}
          <nav aria-label="Footer section navigation" className="lg:col-span-4">
            <div className="font-mono-meta text-[10px] tracking-[0.16em] text-paper/40 uppercase">
              Sections
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(event) => handleRouteClick(event, `/#${item.id}`)}
                    data-cursor="pointer"
                    className="group inline-flex items-baseline gap-2 font-mono-meta text-[11px] tracking-[0.1em] text-paper/65 uppercase transition-colors duration-300 hover:text-accent"
                  >
                    <span className="text-[9px] text-paper/30 transition-colors duration-300 group-hover:text-accent">
                      {item.number}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Direct links */}
          <div className="lg:col-span-3">
            <div className="font-mono-meta text-[10px] tracking-[0.16em] text-paper/40 uppercase">
              Direct
            </div>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={CONTACT.emailHref}
                  data-cursor="pointer"
                  className="group inline-flex max-w-full items-center gap-2 font-mono-meta text-[11px] tracking-[0.04em] break-all text-paper/65 uppercase transition-colors duration-300 hover:text-accent"
                >
                  <span>Email</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsappGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="group inline-flex items-center gap-2 font-mono-meta text-[11px] tracking-[0.04em] text-paper/65 uppercase transition-colors duration-300 hover:text-accent"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.phoneHref}
                  data-cursor="pointer"
                  className="group inline-flex items-center gap-2 font-mono-meta text-[11px] tracking-[0.04em] text-paper/65 uppercase transition-colors duration-300 hover:text-accent"
                >
                  <span>{CONTACT.phoneDisplay}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer SEO Discovery: POPULAR SEARCHES */}
        <div className="border-b border-paper/12 py-10">
          <div className="font-mono-meta text-[10px] tracking-[0.16em] text-paper/45 uppercase">
            POPULAR SEARCHES
          </div>

          {/* Desktop naturally wrapping keyword columns */}
          <div className="mt-5 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_SEARCH_GROUPS.map((group) => (
              <div key={group.id} className="space-y-2">
                <div className="font-mono-meta text-[9px] tracking-[0.14em] text-accent uppercase">
                  {group.title}
                </div>
                <div className="flex flex-wrap items-center gap-y-1 text-xs leading-relaxed">
                  {group.links.slice(0, 6).map((item, idx, arr) => (
                    <React.Fragment key={`footer-${group.id}-${item.label}`}>
                      <a
                        href={`/${item.slug}`}
                        onClick={(e) => handleRouteClick(e, `/${item.slug}`)}
                        data-cursor="pointer"
                        className="text-paper/55 transition-colors hover:text-paper"
                      >
                        {item.label}
                      </a>
                      {idx < arr.length - 1 ? (
                        <span aria-hidden="true" className="mx-2 text-paper/20">
                          |
                        </span>
                      ) : null}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile collapsible groups */}
          <div className="mt-4 divide-y divide-paper/10 sm:hidden">
            {POPULAR_SEARCH_GROUPS.map((group) => {
              const isOpen = openFooterGroup === group.id;
              return (
                <div key={`footer-m-${group.id}`} className="py-2.5">
                  <button
                    type="button"
                    onClick={() => setOpenFooterGroup(isOpen ? '' : group.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className="font-mono-meta text-[10px] tracking-[0.12em] text-paper/75 uppercase">
                      {group.title}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 text-accent transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <div className="mt-2 flex flex-wrap items-center gap-y-1 text-xs leading-relaxed">
                      {group.links.slice(0, 6).map((item, idx, arr) => (
                        <React.Fragment key={`fm-${group.id}-${item.label}`}>
                          <a
                            href={`/${item.slug}`}
                            onClick={(e) => handleRouteClick(e, `/${item.slug}`)}
                            className="text-paper/60 transition-colors hover:text-accent"
                          >
                            {item.label}
                          </a>
                          {idx < arr.length - 1 ? (
                            <span aria-hidden="true" className="mx-2 text-paper/20">
                              |
                            </span>
                          ) : null}
                        </React.Fragment>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Giant masked wordmark */}
        <div className="py-10 sm:py-14">
          <p className="sr-only">Mithesh Priyan M</p>
          <div
            aria-hidden="true"
            className="font-display text-[clamp(2.35rem,13.5vw,14rem)] leading-[0.84] font-black tracking-[-0.06em] uppercase select-none sm:leading-[0.8]"
          >
            <SplitReveal
              lines={['MITHESH', 'PRIYAN M']}
              accentWord="M"
              accentClassName="text-accent"
              lineClassNames={['', 'md:text-right']}
              stagger={0.09}
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-paper/12 py-7 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono-meta text-[10px] tracking-[0.14em] text-paper/45 uppercase">
            © 2026 Mithesh Priyan M
          </span>
          <span className="font-mono-meta text-[10px] tracking-[0.14em] text-paper/35 uppercase">
            All rights reserved · Bengaluru, IN
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="pointer"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-paper/15 px-4 py-2.5 font-mono-meta text-[10px] tracking-[0.12em] text-paper/70 uppercase transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};
