import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { PROCESS_STAGES } from '../data/portfolioData';
import { SplitReveal } from './SplitReveal';

gsap.registerPlugin(ScrollTrigger);

export const Process: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          }
        );
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative bg-[#101010] text-[#F5F3EE] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 flex items-center justify-between border-b border-[#292929] pb-4">
          <span className="font-mono-meta text-xs tracking-[0.16em] text-[#B8B8B2] uppercase">
            04 — HOW I WORK
          </span>
          <span className="font-mono-meta text-xs tracking-[0.14em] text-[#FF4B26] uppercase">
            04 CONNECTED STAGES
          </span>
        </div>

        <h2
          id="process-heading"
          className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.9] text-[clamp(2.4rem,6.2vw,6.2rem)] mb-16 sm:mb-24 max-w-5xl"
        >
          <SplitReveal
            lines={['A GOOD PROCESS.', 'AN EVEN BETTER RESULT.']}
            accentWord="RESULT."
            accentClassName="text-[#FF4B26]"
          />
        </h2>

        {/* Desktop Horizontal Connected Timeline */}
        <div className="hidden lg:block relative">
          {/* Base Track */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[22px] h-[2px] bg-[#292929]"
          />
          {/* Animated Electric Orange Progress Track */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-0 right-0 top-[22px] h-[2px] origin-left bg-[#FF4B26]"
          />

          <div className="grid grid-cols-4 gap-8">
            {PROCESS_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <div
                  key={stage.number}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  data-cursor="pointer"
                  className="group relative pt-14 cursor-pointer"
                >
                  {/* Node Circle */}
                  <div
                    className={`absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'border-[#FF4B26] bg-[#FF4B26] text-[#FFFFFF] scale-110'
                        : 'border-[#292929] bg-[#101010] text-[#B8B8B2] group-hover:border-[#F5F3EE] group-hover:text-[#F5F3EE]'
                    }`}
                  >
                    <span className="font-mono-meta text-xs font-medium">{stage.number}</span>
                  </div>

                  {/* Stage Content */}
                  <div
                    className={`rounded-2xl border p-7 transition-all duration-300 ${
                      isSelected
                        ? 'border-[#FF4B26]/60 bg-[#171717]'
                        : 'border-[#292929] bg-[#131313] group-hover:border-[#B8B8B2]/40'
                    }`}
                  >
                    <span className="font-mono-meta text-[10px] tracking-[0.14em] text-[#FF4B26] uppercase">
                      {stage.focus}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#F5F3EE]">
                      {stage.number} — {stage.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#B8B8B2]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Connected Timeline */}
        <div className="lg:hidden relative pl-10 sm:pl-12">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] top-3 bottom-3 w-[2px] bg-[#292929]"
          />
          <div
            ref={mobileLineRef}
            aria-hidden="true"
            className="absolute left-[18px] top-3 bottom-3 w-[2px] origin-top bg-[#FF4B26]"
          />

          <div className="space-y-8">
            {PROCESS_STAGES.map((stage, idx) => (
              <div key={stage.number} className="relative">
                {/* Node Circle */}
                <div
                  className={`absolute -left-10 sm:-left-12 top-1 flex h-9 w-9 items-center justify-center rounded-full border ${
                    idx === 0
                      ? 'border-[#FF4B26] bg-[#FF4B26] text-[#FFFFFF]'
                      : 'border-[#292929] bg-[#101010] text-[#F5F3EE]'
                  }`}
                >
                  <span className="font-mono-meta text-[11px]">{stage.number}</span>
                </div>

                <div className="rounded-2xl border border-[#292929] bg-[#161616] p-6">
                  <span className="font-mono-meta text-[10px] tracking-[0.14em] text-[#FF4B26] uppercase">
                    {stage.focus}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#F5F3EE]">
                    {stage.number} — {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#B8B8B2]">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
