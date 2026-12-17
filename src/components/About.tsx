import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SplitReveal } from './SplitReveal';

const INFO_ROWS = [
  { label: 'NAME', value: 'MITHESH PRIYAN M' },
  { label: 'ROLE', value: 'CREATIVE WEB DEVELOPER' },
  { label: 'LOCATION', value: 'BENGALURU, INDIA' },
  { label: 'APPROACH', value: 'DESIGN × DEVELOPMENT × TECHNOLOGY' },
  { label: 'EXPERIENCE', value: '6 PRODUCTION CLIENT PLATFORMS' },
];

export const About: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [24, -24]);

  return (
    <section
      id="about"
      ref={containerRef}
      aria-labelledby="about-heading"
      className="relative bg-[#F5F3EE] text-[#101010] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header Index */}
        <div className="mb-12 sm:mb-16 flex items-center justify-between border-b border-[#292929]/15 pb-4">
          <span className="font-mono-meta text-xs tracking-[0.16em] text-[#292929] uppercase">
            01 — ABOUT
          </span>
          <span className="font-mono-meta text-xs tracking-[0.14em] text-[#292929]/70 uppercase">
            BENGALURU · INDIA
          </span>
        </div>

        {/* Display Heading */}
        <h2
          id="about-heading"
          className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.5rem,6.5vw,6.4rem)] mb-16 sm:mb-24"
        >
          <SplitReveal
            lines={['DESIGN MINDED.', 'DEVELOPMENT DRIVEN.']}
            accentWord="DRIVEN."
            accentClassName="text-[#FF4B26]"
          />
        </h2>

        {/* Editorial Asymmetric Split */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column: Statement, Narrative, Editorial Spec Table */}
          <div className="lg:col-span-7 space-y-10">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold leading-[1.15] tracking-[-0.025em] text-[#101010]"
            >
              I ARCHITECT DIGITAL EXPERIENCES THAT EARN ATTENTION.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 text-base sm:text-lg leading-[1.7] text-[#292929] max-w-2xl"
            >
              <p>
                I am Mithesh Priyan M, a creative web developer based in Bengaluru, India.
              </p>
              <p>
                I work directly with ambitious founders, brands and companies to build custom
                websites with agency-level design, thoughtful interactions and high-performance
                development.
              </p>
              <p>
                My approach combines creative direction, frontend engineering and attention to
                detail to create digital experiences that look exceptional and work flawlessly.
              </p>
            </motion.div>

            {/* Structured Editorial Spec Rows (no generic cards) */}
            <div className="pt-4 border-t border-[#292929]/20">
              <dl className="divide-y divide-[#292929]/15 border-b border-[#292929]/20">
                {INFO_ROWS.map((row, idx) => (
                  <motion.div
                    key={row.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline"
                  >
                    <dt className="sm:col-span-4 font-mono-meta text-[11px] tracking-[0.14em] text-[#292929]/70 uppercase">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 font-display text-sm sm:text-base font-semibold tracking-[0.02em] text-[#101010] uppercase">
                      {row.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5">
            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#292929]/10">
                <motion.img
                  style={{ y: portraitY }}
                  src="/assets/portrait.jpg"
                  alt="Mithesh Priyan M — Independent Creative Web Developer in Bengaluru"
                  loading="lazy"
                  className="h-[108%] w-full object-cover object-top scale-[1.02] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {/* Minimal editorial corner tag */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-[#101010]/85 px-4 py-2.5 text-[#F5F3EE] backdrop-blur-sm">
                  <span className="font-mono-meta text-[10px] tracking-[0.14em] uppercase">
                    MITHESH PRIYAN M
                  </span>
                  <span className="font-mono-meta text-[10px] tracking-[0.14em] text-[#FF4B26] uppercase">
                    12.9716° N, 77.5946° E
                  </span>
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono-meta text-[11px] tracking-[0.1em] text-[#292929]/70 uppercase">
                <span>INDEPENDENT STUDIO PRACTICE</span>
                <span>BENGALURU, IN</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
};
