import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CONTACT } from '../data/portfolioData';
import { EASE_OUT, riseUp, staggerContainer } from '../lib/motion';
import { HeroSculpture } from './HeroSculpture';
import { MagneticButton } from './MagneticButton';
import { SplitReveal } from './SplitReveal';
import { Asterisk } from './Asterisk';

const TICKER_ITEMS = [
  'CREATIVE WEB DESIGN',
  'FRONTEND ARCHITECTURE',
  'INTERACTION SYSTEMS',
  'AI INTEGRATION',
  'E-COMMERCE PLATFORMS',
  'BENGALURU, INDIA',
];

interface HeroProps {
  /** Becomes true the moment the preloader curtain starts lifting. */
  introDone: boolean;
}

export const Hero: React.FC<HeroProps> = ({ introDone }) => {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 1800], [-6, 6]);

  // Tactile scroll depth on desktop & mobile — headline glides up while sculpture scales & rotates.
  const textY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0.35]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const scrollToWork = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      data-nav-theme="light"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-paper text-ink"
    >
      {/* Pointer-reactive orbital drawing */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: visualY, scale: visualScale }}
        className="pointer-events-none absolute inset-0"
      >
        <HeroSculpture />
      </motion.div>

      {/* Soft paper seam above the ticker */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-paper"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pt-20 pb-6 sm:px-8 sm:pt-28 sm:pb-10 lg:px-12 lg:pt-32">
        {/* Editorial meta rail */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.15 }}
          className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2.5 border-b border-ink/15 pb-4 font-mono-meta text-[10px] tracking-[0.16em] uppercase sm:text-[11px]"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-ink/70">
            <span>Independent Creative Developer</span>
            <span aria-hidden="true" className="text-ink/25">
              /
            </span>
            <span>Bengaluru, India</span>
          </div>

          <div className="inline-flex items-center gap-2 text-ink">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>Available for select projects — 2026</span>
          </div>
        </motion.div>

        {/* Oversized headline — the main event */}
        <motion.div
          style={
            prefersReducedMotion ? undefined : { y: textY, scale: textScale, opacity: textOpacity }
          }
          className="flex flex-1 flex-col justify-center py-6 sm:py-12 lg:py-10"
        >
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.65, ease: EASE_OUT, delay: 0.25 }}
            className="mb-4 flex items-center gap-3 font-mono-meta text-[10px] tracking-[0.18em] text-stone uppercase sm:mb-8"
          >
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            <span>Portfolio — Selected Works</span>
          </motion.p>

          <h1 className="font-display text-[clamp(1.85rem,8vw,8.75rem)] leading-[0.88] font-black tracking-[-0.055em] uppercase sm:leading-[0.84]">
            <SplitReveal
              immediate
              active={introDone}
              lines={['BUILD DIGITAL', 'EXPERIENCES THAT', 'LOOK expensive.']}
              accentWord="expensive."
              lineClassNames={['', 'md:pl-[7.5vw]', 'md:pl-[1.5vw]']}
              delay={0.1}
              stagger={0.055}
            />
          </h1>
        </motion.div>

        {/* Supporting copy + actions */}
        <motion.div
          initial="hidden"
          animate={introDone ? 'show' : 'hidden'}
          variants={staggerContainer(0.12, 0.55)}
          className="grid grid-cols-1 gap-8 border-t border-ink/15 pt-6 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <motion.div variants={riseUp} className="space-y-1.5 lg:col-span-6">
            <p className="max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg">
              Custom websites, sharp UI, and high-impact motion — engineered for brands ready to stand out.
            </p>
            <p className="font-mono-meta text-[11px] tracking-[0.08em] text-stone uppercase">
              9 client platforms shipped · Bengaluru, India · Starting ₹8,000+
            </p>
          </motion.div>

          <motion.div
            variants={riseUp}
            className="flex flex-wrap items-center gap-3 sm:gap-4 lg:col-span-6 lg:justify-end"
          >
            <MagneticButton
              href={CONTACT.whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              wrapperClassName="w-full sm:w-auto"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-4 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:bg-ink sm:w-auto sm:text-xs"
            >
              <span>Let&apos;s Build Something</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </MagneticButton>

            <MagneticButton
              href="#work"
              onClick={scrollToWork}
              wrapperClassName="w-full sm:w-auto"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-ink/20 px-7 py-4 text-[11px] font-semibold tracking-[0.12em] text-ink uppercase transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper sm:w-auto sm:text-xs"
            >
              <span>Explore My Work</span>
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Editorial ticker seam with scroll-velocity skew */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.65 }}
        style={prefersReducedMotion ? undefined : { skewX: marqueeSkew }}
        className="relative z-10 overflow-hidden border-t border-ink/10 bg-ink py-3.5 text-paper"
      >
        <div className="animate-marquee" aria-hidden="true">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-7 pr-7 font-mono-meta text-[10px] tracking-[0.18em] whitespace-nowrap uppercase sm:text-[11px]"
            >
              <span>{item}</span>
              <Asterisk
                className={`h-2.5 w-2.5 shrink-0 ${idx % 3 === 1 ? 'text-paper/40' : 'text-accent'}`}
              />
            </div>
          ))}
        </div>
        <span className="sr-only">
          Creative Web Design, Frontend Architecture, Interaction Systems, AI Integration,
          E-commerce Platforms, Bengaluru India
        </span>
      </motion.div>
    </section>
  );
};
