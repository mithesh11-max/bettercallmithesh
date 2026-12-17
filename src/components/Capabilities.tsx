import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { SplitReveal } from './SplitReveal';

export const Capabilities: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#F5F3EE] text-[#101010] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 flex items-center justify-between border-b border-[#292929]/15 pb-4">
          <span className="font-mono-meta text-xs tracking-[0.16em] text-[#292929] uppercase">
            03 — WHAT I DO
          </span>
          <span className="font-mono-meta text-xs tracking-[0.14em] text-[#292929]/70 uppercase">
            DESIGN × ENGINEERING
          </span>
        </div>

        <div className="mb-14 sm:mb-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2
              id="capabilities-heading"
              className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.9] text-[clamp(2.5rem,6.5vw,6.4rem)]"
            >
              <SplitReveal
                lines={['FROM FIRST IDEA', 'TO FINAL PIXEL.']}
                accentWord="PIXEL."
                accentClassName="text-[#FF4B26]"
              />
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-base sm:text-lg leading-relaxed text-[#292929]">
              Every discipline under one roof — pairing creative direction with clean production
              code.
            </p>
          </div>
        </div>

        {/* Editorial Interactive List */}
        <div className="border-t border-[#292929]/20">
          {SERVICES.map((service, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <motion.article
                key={service.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
                data-cursor="pointer"
                className={`group relative cursor-pointer border-b border-[#292929]/20 transition-colors duration-300 ${
                  isActive ? 'bg-[#FFFFFF]' : 'bg-transparent hover:bg-[#FFFFFF]/60'
                }`}
              >
                {/* Left Electric Orange Accent Bar on Active */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-[#FF4B26] transition-transform duration-300 origin-top ${
                    isActive ? 'scale-y-100' : 'scale-y-0'
                  }`}
                />

                <div className="grid grid-cols-1 gap-5 px-4 py-8 sm:px-7 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-8">
                  {/* Index + Title */}
                  <div className="lg:col-span-5 flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono-meta text-xs sm:text-sm tracking-[0.14em] transition-colors duration-200 ${
                        isActive ? 'text-[#FF4B26]' : 'text-[#292929]/60'
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-[-0.02em] text-[#101010] transition-transform duration-300 group-hover:translate-x-1">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-4">
                    <p className="text-sm sm:text-base leading-relaxed text-[#292929]">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverables & Arrow */}
                  <div className="lg:col-span-3 flex flex-wrap items-center justify-between gap-3 lg:justify-end">
                    <div className="flex flex-wrap gap-1.5 lg:justify-end">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className={`rounded-full px-2.5 py-1 font-mono-meta text-[10px] tracking-[0.06em] uppercase transition-colors duration-200 ${
                            isActive
                              ? 'bg-[#101010] text-[#F5F3EE]'
                              : 'border border-[#292929]/20 text-[#292929]/80'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <ArrowRight
                      aria-hidden="true"
                      className={`hidden sm:block h-5 w-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'translate-x-1 text-[#FF4B26]'
                          : 'text-[#292929]/40 group-hover:translate-x-1 group-hover:text-[#101010]'
                      }`}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
