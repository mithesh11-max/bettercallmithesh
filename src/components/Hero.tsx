import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CONTACT } from '../data/portfolioData';
import { HeroSculpture } from './HeroSculpture';
import { MagneticButton } from './MagneticButton';
import { SplitReveal } from './SplitReveal';

const MARQUEE_ITEMS = [
  'CREATIVE WEB DESIGN',
  'FRONTEND ARCHITECTURE',
  'INTERACTION SYSTEMS',
  'AI INTEGRATION',
  'BENGALURU, INDIA',
  '6 PRODUCTION PLATFORMS',
];

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToWork = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#101010] pt-24 sm:pt-28 text-[#F5F3EE]"
    >
      {/* Coherent Cursor-Reactive Geometric Sculpture */}
      <HeroSculpture />

      {/* Subtle architectural edge vignette so typography stays razor legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#101010]/45 via-transparent to-[#101010]/85"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14">
        {/* Small Editorial Introduction Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-[#292929] pb-4 pt-2"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 font-mono-meta text-[11px] tracking-[0.14em] text-[#B8B8B2] uppercase">
            <span>INDEPENDENT CREATIVE DEVELOPER</span>
            <span className="hidden sm:inline text-[#292929]">/</span>
            <span>BASED IN BENGALURU, INDIA</span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono-meta text-[11px] tracking-[0.14em] text-[#F5F3EE] uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4B26] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4B26]" />
            </span>
            <span>AVAILABLE FOR SELECT PROJECTS</span>
          </div>
        </motion.div>

        {/* Massive Editorial Headline */}
        <div className="my-auto py-8 sm:py-12 lg:py-14">
          <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.89] text-[clamp(2.85rem,8.8vw,9.2rem)]">
            <SplitReveal
              immediate
              lines={['BUILD DIGITAL', 'EXPERIENCES THAT', 'LOOK EXPENSIVE.']}
              accentWord="EXPENSIVE."
              accentClassName="text-[#FF4B26]"
              lineClassName="nth-[2]:md:pl-[6vw] nth-[3]:md:pl-[2vw]"
            />
          </h1>
        </div>

        {/* Supporting Copy & Primary / Secondary CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 border-t border-[#292929] pt-7 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-6 space-y-1.5">
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#F5F3EE]/90">
              I design and develop distinctive digital experiences for brands and businesses that
              want to stand out.
            </p>
            <p className="text-sm sm:text-base text-[#B8B8B2]">
              Independent creative developer based in Bengaluru, India.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center gap-4 lg:justify-end">
            <MagneticButton
              href={CONTACT.whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              cursorText="START"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#FF4B26] px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.1em] text-[#FFFFFF] uppercase transition-all duration-200 hover:bg-[#FFFFFF] hover:text-[#101010]"
            >
              <span>LET&apos;S BUILD SOMETHING</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href="#work"
              onClick={scrollToWork}
              cursorText="WORK"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#292929] bg-[#101010]/70 px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.1em] text-[#F5F3EE] uppercase transition-all duration-200 hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#101010]"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Editorial Ticker Seam */}
      <div className="relative z-10 border-t border-[#292929] bg-[#101010] py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-8 pr-8 font-mono-meta text-[11px] tracking-[0.18em] text-[#B8B8B2] uppercase whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4B26]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
