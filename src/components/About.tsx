import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';
import { SectionLabel } from './SectionLabel';
import { SplitReveal } from './SplitReveal';
import { ScrollWords } from './ScrollWords';

const INFO_ROWS = [
  { label: 'NAME', value: 'MITHESH PRIYAN M' },
  { label: 'ROLE', value: 'CREATIVE WEB DEVELOPER' },
  { label: 'LOCATION', value: 'BENGALURU, INDIA' },
  { label: 'APPROACH', value: 'DESIGN × DEVELOPMENT × TECHNOLOGY' },
  { label: 'EXPERIENCE', value: '8 PRODUCTION CLIENT PLATFORMS' },
];

export const About: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const figureRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ['start end', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  return (
    <section
      id="about"
      data-nav-theme="light"
      aria-labelledby="about-heading"
      className="relative overflow-clip bg-paper py-20 text-ink sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionLabel index="01" title="About" meta="Bengaluru, India" tone="light" />

        {/* Editorial heading — line by line, word by word */}
        <h2
          id="about-heading"
          className="mt-10 font-display text-[clamp(1.85rem,7vw,6.8rem)] leading-[0.88] font-black tracking-[-0.055em] uppercase sm:mt-12 sm:leading-[0.86]"
        >
          <SplitReveal
            lines={['DESIGN MINDED.', 'DEVELOPMENT driven.']}
            accentWord="driven."
            lineClassNames={['', 'md:pl-[12vw]']}
            stagger={0.06}
          />
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-16 sm:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left: statement, narrative, metadata */}
          <div className="lg:col-span-7">
            <ScrollWords
              className="max-w-3xl font-display text-[clamp(1.5rem,3vw,2.55rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink uppercase"
              text="I ARCHITECT DIGITAL EXPERIENCES THAT EARN attention."
              accentWord="attention."
            />

            <div className="mt-10 grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-2 sm:gap-10">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.75, ease: EASE_OUT }}
                className="text-base leading-[1.75] text-stone sm:text-[17px]"
              >
                I&apos;m Mithesh Priyan M — a creative web developer based in Bengaluru, India. I
                work directly with ambitious founders, brands and companies to build custom
                websites with agency-level design, thoughtful interactions and high-performance
                development.
              </motion.p>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.1 }}
                className="text-base leading-[1.75] text-stone sm:text-[17px]"
              >
                My approach combines creative direction, frontend engineering and an obsessive eye
                for detail — creating digital experiences that look exceptional and work
                flawlessly.
              </motion.p>
            </div>

            {/* Metadata ledger — quiet hover, not buttons */}
            <dl className="mt-12 border-t border-ink/15">
              {INFO_ROWS.map((row, idx) => (
                <motion.div
                  key={row.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: idx * 0.06 }}
                  className="group relative grid grid-cols-12 items-baseline gap-x-4 gap-y-1 border-b border-ink/15 py-4 sm:py-5"
                >
                  <dt className="col-span-12 flex items-center gap-2 font-mono-meta text-[10px] tracking-[0.16em] text-stone uppercase transition-colors duration-300 group-hover:text-accent sm:col-span-3">
                    {row.label}
                  </dt>
                  <dd className="col-span-12 font-display text-[15px] font-bold tracking-[-0.01em] text-ink uppercase transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 sm:col-span-9 sm:text-[17px]">
                    {row.value}
                  </dd>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                </motion.div>
              ))}
            </dl>
          </div>

          {/* Right: editorial portrait */}
          <div className="lg:col-span-5">
            <div ref={figureRef} className="lg:sticky lg:top-24">
              <motion.figure
                initial={
                  prefersReducedMotion ? false : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }
                }
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 1.05, ease: EASE_OUT }}
                className="relative"
              >
                <div className="relative">
                  {/* Offset accent plate */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-2.5 -bottom-2.5 h-full w-full border border-accent/70 sm:-right-5 sm:-bottom-5"
                  />

                  <div className="group relative aspect-[4/5] w-full overflow-hidden bg-paper-deep">
                    <motion.div
                      style={prefersReducedMotion ? undefined : { y: portraitY }}
                      className="absolute inset-x-0 -inset-y-[7%]"
                    >
                      <img
                        src="/assets/portrait.jpg"
                        alt="Mithesh Priyan M — independent creative web developer in Bengaluru"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="h-full w-full object-cover object-top grayscale-[10%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                      />
                    </motion.div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
                    />

                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 bg-ink/85 px-4 py-2.5 text-paper backdrop-blur-sm">
                      <span className="font-mono-meta text-[10px] tracking-[0.14em] uppercase">
                        Mithesh Priyan M
                      </span>
                      <span className="font-mono-meta text-[10px] tracking-[0.14em] text-accent uppercase">
                        Creative Developer
                      </span>
                    </div>
                  </div>
                </div>

                <figcaption className="mt-6 flex flex-col gap-1.5 border-t border-ink/15 pt-3 font-mono-meta text-[10px] tracking-[0.14em] text-stone uppercase sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span>Independent studio practice</span>
                  <span>12.9716° N, 77.5946° E</span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
