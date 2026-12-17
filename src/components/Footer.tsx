import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#292929] bg-[#101010] text-[#F5F3EE] py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start pb-12 border-b border-[#292929]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="font-display text-lg font-bold tracking-[0.04em] uppercase">
              MITHESH PRIYAN M
            </div>
            <div className="font-mono-meta text-xs tracking-[0.14em] text-[#FF4B26] uppercase">
              INDEPENDENT CREATIVE WEB DEVELOPER
            </div>
            <p className="text-sm text-[#B8B8B2] max-w-sm">
              DESIGNING AND DEVELOPING DIGITAL EXPERIENCES.
            </p>
            <div className="font-mono-meta text-xs tracking-[0.12em] text-[#B8B8B2]/75 uppercase">
              BENGALURU, INDIA
            </div>
          </div>

          {/* Section Navigation */}
          <nav aria-label="Footer Section Navigation" className="md:col-span-5">
            <div className="font-mono-meta text-[10px] tracking-[0.16em] text-[#B8B8B2]/60 uppercase mb-4">
              SECTIONS
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    data-cursor="pointer"
                    className="font-mono-meta text-xs tracking-[0.1em] text-[#B8B8B2] uppercase transition-colors hover:text-[#FF4B26]"
                  >
                    {item.number} · {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to Top */}
          <div className="md:col-span-2 flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="pointer"
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 rounded-full border border-[#292929] px-5 py-3 font-mono-meta text-[11px] tracking-[0.12em] text-[#F5F3EE] uppercase transition-colors hover:border-[#FF4B26] hover:bg-[#FF4B26] hover:text-[#FFFFFF]"
            >
              <span>BACK TO TOP</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-meta text-[11px] tracking-[0.12em] text-[#B8B8B2]/70 uppercase">
          <span>© 2026 MITHESH PRIYAN M</span>
          <span>ALL RIGHTS RESERVED · BENGALURU, IN</span>
        </div>
      </div>
    </footer>
  );
};
