import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Check, MousePointer2, Plus } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { EASE_OUT } from '../lib/motion';
import { SectionLabel } from './SectionLabel';
import { SplitReveal } from './SplitReveal';

const EASE_CLASS = 'ease-[cubic-bezier(0.16,1,0.3,1)]';

/* ------------------------------------------------------------------ */
/*  Bespoke abstract specimens — one per discipline                    */
/* ------------------------------------------------------------------ */

const SpecimenDesign: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center">
    <span className="absolute top-0 left-0 font-mono-meta text-[9px] tracking-[0.16em] text-stone uppercase">
      Type / Grid / Form
    </span>

    <span aria-hidden="true" className="absolute inset-x-0 top-[26%] h-px bg-ink/10" />
    <span aria-hidden="true" className="absolute inset-x-0 top-[50%] h-px bg-ink/10" />
    <span aria-hidden="true" className="absolute inset-x-0 top-[74%] h-px bg-ink/10" />
    <span
      aria-hidden="true"
      className="absolute inset-y-0 left-1/3 w-px bg-ink/[0.07]"
    />
    <span
      aria-hidden="true"
      className="absolute inset-y-0 left-2/3 w-px bg-ink/[0.07]"
    />

    <span className="relative -translate-x-5 -translate-y-3 font-display text-[8.5rem] leading-none font-black tracking-[-0.06em] text-ink select-none">
      Aa
    </span>
    <span className="serif-accent absolute translate-x-[3.4rem] translate-y-[3.3rem] text-[7.5rem] leading-none text-accent select-none">
      Aa
    </span>

    <div className="absolute bottom-0 left-0 flex items-center gap-2">
      {['#11100E', '#FF4B26', '#E6E0D4', '#6F6B62'].map((color) => (
        <span
          key={color}
          aria-hidden="true"
          className="h-4 w-4 rounded-full border border-ink/10"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
    <span className="absolute right-0 bottom-0 font-mono-meta text-[9px] tracking-[0.16em] text-stone uppercase">
      Display × Serif
    </span>
  </div>
);

const SpecimenFrontend: React.FC = () => (
  <div className="relative flex h-full w-full flex-col justify-between">
    <div className="flex items-center justify-between font-mono-meta text-[9px] tracking-[0.16em] text-stone uppercase">
      <span>Semantic / Responsive</span>
      <span>60 FPS</span>
    </div>

    <div className="relative mx-auto w-full max-w-[300px] rounded-2xl border border-ink/12 bg-paper-soft p-3 shadow-[0_18px_40px_-24px_rgba(17,16,14,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-ink/10 pb-2.5">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink/15" />
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="ml-auto font-mono-meta text-[8px] tracking-[0.14em] text-stone uppercase">
          app.tsx
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="col-span-2 rounded-xl bg-ink p-3.5 text-paper">
          <div aria-hidden="true" className="h-1.5 w-9 rounded-full bg-accent" />
          <div aria-hidden="true" className="mt-3 h-1.5 w-full rounded-full bg-paper/25" />
          <div aria-hidden="true" className="mt-1.5 h-1.5 w-3/4 rounded-full bg-paper/15" />
          <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-paper px-2.5 py-1 font-mono-meta text-[8px] tracking-[0.12em] text-ink uppercase">
            Build <span aria-hidden="true">→</span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div aria-hidden="true" className="flex-1 rounded-lg border border-ink/12 bg-paper" />
          <div aria-hidden="true" className="flex-1 rounded-lg bg-accent" />
        </div>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-2" aria-hidden="true">
        <div className="h-9 rounded-lg bg-paper-deep" />
        <div className="h-9 rounded-lg bg-paper-deep" />
        <div className="h-9 rounded-lg bg-paper-deep" />
      </div>

      <div className="absolute -right-3 -bottom-4 -rotate-3 rounded-lg border border-ink/12 bg-paper px-3 py-2 font-mono-meta text-[9px] text-ink shadow-[0_10px_24px_-14px_rgba(17,16,14,0.45)]">
        <span className="text-accent">&lt;</span>Experience built
        <span className="text-accent"> /&gt;</span>
      </div>
    </div>

    <div className="flex items-center justify-between font-mono-meta text-[9px] tracking-[0.16em] text-stone uppercase">
      <span>React · TypeScript</span>
      <span>Clean &amp; typed</span>
    </div>
  </div>
);

const SpecimenInteraction: React.FC = () => (
  <div className="relative flex h-full w-full flex-col justify-between">
    <div className="flex items-center justify-between font-mono-meta text-[9px] tracking-[0.16em] text-stone uppercase">
      <span>Motion / Feedback</span>
      <span>Purposeful</span>
    </div>

    <div className="relative mx-auto flex h-60 w-60 items-center justify-center">
      <div aria-hidden="true" className="absolute inset-0 rounded-full border border-ink/12" />
      <div aria-hidden="true" className="absolute inset-7 rounded-full border border-dashed border-ink/12" />
      <div aria-hidden="true" className="absolute inset-14 rounded-full border border-accent/35" />

      <div aria-hidden="true" className="animate-spin-slow absolute inset-0">
        <span className="absolute top-0 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_7px_rgba(255,75,38,0.14)]" />
      </div>

      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white shadow-[0_18px_36px_-12px_rgba(255,75,38,0.65)]">
        <MousePointer2 aria-hidden="true" className="h-5 w-5" />
      </div>

      <span className="absolute top-3 right-2 rounded-full border border-ink/12 bg-paper px-2.5 py-1 font-mono-meta text-[8px] tracking-[0.14em] text-ink uppercase shadow-xs">
        ease-out-expo
      </span>
    </div>

    <div className="flex items-end justify-between gap-4">
      <svg
        viewBox="0 0 120 64"
        aria-hidden="true"
        className="h-12 w-24 overflow-visible"
        fill="none"
      >
        <path d="M2 62H118" stroke="currentColor" strokeOpacity="0.14" />
        <path d="M2 2V62H118" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="2 4" />
        <path
          d="M2 62C20 4 42 2 118 2"
          stroke="#FF4B26"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="118" cy="2" r="3.5" fill="#FF4B26" />
      </svg>
      <span className="text-right font-mono-meta text-[9px] leading-relaxed tracking-[0.14em] text-stone uppercase">
        cubic-bezier
        <br />
        (0.16, 1, 0.3, 1)
      </span>
    </div>
  </div>
);

const SpecimenCommerce: React.FC = () => (
  <div className="flex h-full w-full flex-col justify-between">
    <div className="flex items-center justify-between font-mono-meta text-[9px] tracking-[0.16em] text-stone uppercase">
      <span>Catalogue / Checkout</span>
      <span>02 items</span>
    </div>

    <div className="grid grid-cols-2 gap-3">
      {/* Product 01 */}
      <div className="flex aspect-[4/4.4] flex-col justify-between rounded-2xl bg-ink p-4 text-paper">
        <div className="flex items-start justify-between">
          <span className="font-mono-meta text-[8px] tracking-[0.14em] text-paper/50 uppercase">
            No. 01
          </span>
          <span className="rounded-full bg-accent px-2 py-0.5 font-mono-meta text-[8px] tracking-[0.1em] text-white uppercase">
            New
          </span>
        </div>
        <div aria-hidden="true" className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <span className="absolute h-16 w-16 rounded-full border-[5px] border-accent" />
          <span className="absolute h-7 w-7 rounded-full bg-paper" />
        </div>
        <div className="flex items-end justify-between">
          <span className="font-display text-[11px] font-bold tracking-[0.02em] uppercase">
            Halo Lamp
          </span>
          <span className="font-mono-meta text-[10px] text-accent">₹2,400</span>
        </div>
      </div>

      {/* Product 02 */}
      <div className="flex aspect-[4/4.4] flex-col justify-between rounded-2xl border border-ink/10 bg-paper-deep p-4">
        <div className="flex items-start justify-between">
          <span className="font-mono-meta text-[8px] tracking-[0.14em] text-stone uppercase">
            No. 02
          </span>
          <span className="h-2 w-2 rounded-full border border-ink/25" aria-hidden="true" />
        </div>
        <div aria-hidden="true" className="mx-auto flex h-20 w-20 items-end justify-center">
          <span className="h-14 w-9 rounded-t-full rounded-b-lg bg-paper-soft shadow-[inset_-6px_0_0_rgba(17,16,14,0.08)]" />
          <span className="-ml-1 h-9 w-9 rounded-full bg-accent/90" />
        </div>
        <div className="flex items-end justify-between">
          <span className="font-display text-[11px] font-bold tracking-[0.02em] text-ink uppercase">
            Form Vase
          </span>
          <span className="font-mono-meta text-[10px] text-ink">₹3,900</span>
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between gap-3 rounded-full bg-ink py-2.5 pr-2 pl-5 text-paper">
      <span className="font-mono-meta text-[9px] tracking-[0.14em] uppercase">
        Bag (1) — ₹2,400
      </span>
      <span className="rounded-full bg-accent px-3.5 py-1.5 font-mono-meta text-[9px] tracking-[0.12em] text-white uppercase">
        Checkout →
      </span>
    </div>
  </div>
);

const SpecimenAI: React.FC = () => (
  <div className="flex h-full w-full flex-col justify-between">
    <div className="flex items-center justify-between font-mono-meta text-[9px] tracking-[0.16em] text-stone uppercase">
      <span>Assistant / Knowledge</span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        Streaming
      </span>
    </div>

    <div className="relative mx-auto flex h-56 w-56 items-center justify-center">
      <div aria-hidden="true" className="absolute inset-0 rounded-full border border-ink/10" />
      <div
        aria-hidden="true"
        className="animate-spin-slower absolute inset-5 rounded-full border border-dashed border-ink/15"
      />
      <div
        aria-hidden="true"
        className="animate-spin-slow absolute inset-0"
      >
        <span className="absolute top-1/2 -right-1 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-ink" />
      </div>
      <div className="amexo-orb animate-spin-slow h-24 w-24 shadow-[0_22px_45px_-14px_rgba(255,75,38,0.6)]" />

      <span className="absolute top-4 right-0 rounded-full border border-ink/12 bg-paper px-3 py-1.5 font-mono-meta text-[8px] tracking-[0.12em] text-ink uppercase shadow-xs">
        Ask me anything
      </span>
    </div>

    <div className="flex items-end gap-2.5">
      <span aria-hidden="true" className="amexo-orb h-8 w-8 shrink-0" />
      <div className="rounded-2xl rounded-bl-sm border border-ink/10 bg-paper-soft px-4 py-3 shadow-xs">
        <p className="text-xs leading-relaxed text-ink">
          &ldquo;Grounded in Mithesh&rsquo;s verified portfolio data — projects, pricing, process,
          stack.&rdquo;
        </p>
        <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
          <span className="typing-dot h-1 w-1 rounded-full bg-accent" />
          <span
            className="typing-dot h-1 w-1 rounded-full bg-accent"
            style={{ animationDelay: '0.18s' }}
          />
          <span
            className="typing-dot h-1 w-1 rounded-full bg-accent"
            style={{ animationDelay: '0.36s' }}
          />
        </div>
      </div>
    </div>
  </div>
);

const ScoreRing: React.FC<{ label: string; score: number }> = ({ label, score }) => {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="flex flex-col items-center rounded-xl border border-ink/10 bg-paper-soft px-2 py-3.5">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r={radius} fill="none" stroke="#E6E0D4" strokeWidth="4" />
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke={score >= 100 ? '#11100E' : '#FF4B26'}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="absolute font-display text-lg font-black tracking-[-0.04em] text-ink">
          {score}
        </span>
      </div>
      <span className="mt-2 text-center font-mono-meta text-[8px] tracking-[0.12em] text-stone uppercase">
        {label}
      </span>
    </div>
  );
};

const SpecimenDeploy: React.FC = () => (
  <div className="flex h-full w-full flex-col justify-between">
    <div className="flex items-center justify-between font-mono-meta text-[9px] tracking-[0.16em] text-stone uppercase">
      <span>Deploy / Measure</span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        Production
      </span>
    </div>

    <div className="grid grid-cols-3 gap-2.5">
      <ScoreRing label="Performance" score={99} />
      <ScoreRing label="SEO" score={100} />
      <ScoreRing label="Best Practices" score={100} />
    </div>

    <div className="rounded-2xl bg-ink p-4 text-paper">
      <div className="flex items-center justify-between font-mono-meta text-[9px] tracking-[0.14em] uppercase">
        <span className="text-paper/55">yourbrand.com</span>
        <span className="inline-flex items-center gap-1.5 text-accent">
          <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Live
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {['SSL secured', 'Global CDN', 'Core Web Vitals'].map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 rounded-lg border border-paper/10 bg-paper/[0.04] px-2 py-2 font-mono-meta text-[8px] tracking-[0.04em] text-paper/75"
          >
            <Check aria-hidden="true" className="h-2.5 w-2.5 shrink-0 text-accent" />
            {item}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const SPECIMENS: React.FC[] = [
  SpecimenDesign,
  SpecimenFrontend,
  SpecimenInteraction,
  SpecimenCommerce,
  SpecimenAI,
  SpecimenDeploy,
];

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export const Capabilities: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewIndex, setPreviewIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const headingDrift = useTransform(scrollYProgress, [0, 1], [-16, 18]);

  const previewService = SERVICES[previewIndex];
  const ActiveSpecimen = SPECIMENS[previewIndex];

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      data-nav-theme="light"
      aria-labelledby="capabilities-heading"
      className="relative overflow-clip bg-paper py-20 text-ink sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionLabel
          index="03"
          title="Capabilities"
          meta="Design × Engineering × Interaction"
          tone="light"
        />

        {/* Opener */}
        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.h2
            id="capabilities-heading"
            style={prefersReducedMotion ? undefined : { x: headingDrift }}
            className="font-display text-[clamp(1.75rem,6.8vw,7.2rem)] leading-[0.88] font-black tracking-[-0.055em] uppercase sm:leading-[0.84] lg:col-span-8"
          >
            <SplitReveal
              lines={['DESIGN & ENGINEERING,', 'DOWN TO THE pixel.']}
              accentWord="pixel."
              lineClassNames={['', 'md:pl-[6vw]']}
              stagger={0.055}
            />
          </motion.h2>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="max-w-sm text-sm leading-[1.75] text-stone sm:text-[15px]">
              Design, frontend code, motion, and launch — six core capabilities handled directly.
            </p>
          </div>
        </div>

        {/* Interactive list + live specimen */}
        <div className="mt-14 grid grid-cols-1 gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ul className="border-t border-ink/15">
              {SERVICES.map((service, index) => {
                const isActive = activeIndex === index;
                const isPreviewed = previewIndex === index;

                return (
                  <li key={service.number} className="border-b border-ink/15">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(index);
                        setPreviewIndex(index);
                      }}
                      onMouseEnter={() => setPreviewIndex(index)}
                      onMouseLeave={() => setPreviewIndex(activeIndex)}
                      onFocus={() => setPreviewIndex(index)}
                      aria-expanded={isActive}
                      aria-controls={`capability-panel-${service.number}`}
                      data-cursor="pointer"
                      className="group relative block w-full py-5 text-left sm:py-6"
                    >
                      <span className="flex items-center gap-3.5 sm:gap-6">
                        <span
                          className={`font-mono-meta text-[10px] tracking-[0.14em] transition-colors duration-300 ${
                            isActive || isPreviewed ? 'text-accent' : 'text-stone'
                          }`}
                        >
                          {service.number}
                        </span>

                        <span
                          className={`flex-1 font-display text-[clamp(1.18rem,4.1vw,2.7rem)] leading-[1.08] font-bold tracking-[-0.03em] uppercase transition-[color,transform] duration-500 sm:leading-[1.04] sm:tracking-[-0.035em] ${EASE_CLASS} ${
                            isActive ? 'text-ink' : 'text-ink/60 group-hover:text-ink'
                          } ${isPreviewed && !isActive ? 'translate-x-1.5' : ''}`}
                        >
                          {service.title}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${EASE_CLASS} ${
                            isActive
                              ? 'rotate-45 border-accent bg-accent text-white'
                              : 'border-ink/15 text-ink group-hover:border-ink'
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </span>

                      {/* Sweeping accent underline */}
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-accent transition-transform duration-700 ${EASE_CLASS} ${
                          isActive || isPreviewed ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id={`capability-panel-${service.number}`}
                          initial={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={
                            prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }
                          }
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.55, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 sm:pl-[3.25rem] lg:pl-[3.75rem]">
                            <p className="max-w-xl text-[15px] leading-[1.75] text-stone sm:text-base">
                              {service.description}
                            </p>

                            {/* Mobile live specimen + deliverables */}
                            <div className="mt-5 space-y-4 lg:hidden">
                              <div className="relative h-[265px] w-full overflow-hidden rounded-2xl border border-ink/12 bg-paper-soft p-5">
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0"
                                  style={{
                                    backgroundImage:
                                      'linear-gradient(to right, rgba(17,16,14,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,16,14,0.04) 1px, transparent 1px)',
                                    backgroundSize: '42px 42px',
                                  }}
                                />
                                <div className="relative h-full w-full">
                                  {React.createElement(SPECIMENS[index])}
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-1.5">
                                {service.deliverables.map((item) => (
                                  <span
                                    key={item}
                                    className="rounded-full border border-ink/12 bg-paper-soft px-2.5 py-1 font-mono-meta text-[9px] tracking-[0.08em] text-stone uppercase"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 font-mono-meta text-[10px] tracking-[0.14em] text-stone uppercase">
              Select a discipline to read more
              <span className="hidden lg:inline"> — the specimen updates as you explore</span>
            </p>
          </div>

          {/* Sticky specimen preview — desktop only */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24">
              <div className="overflow-hidden rounded-2xl border border-ink/12 bg-paper-soft shadow-[0_34px_80px_-46px_rgba(17,16,14,0.45)]">
                {/* Panel header */}
                <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3.5 font-mono-meta text-[10px] tracking-[0.16em] uppercase">
                  <span className="text-stone">Specimen — {previewService.number}</span>
                  <span className="inline-flex items-center gap-2 text-ink">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent"
                    />
                    Live preview
                  </span>
                </div>

                {/* Canvas */}
                <div className="relative aspect-square w-full overflow-hidden bg-paper p-7 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(17,16,14,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,16,14,0.045) 1px, transparent 1px)',
                      backgroundSize: '56px 56px',
                    }}
                  />
                  <div className="relative h-full w-full">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={previewService.number}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.985 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.42, ease: EASE_OUT }}
                        className="absolute inset-0"
                      >
                        <ActiveSpecimen />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Panel footer */}
                <div className="border-t border-ink/10 px-5 py-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-sm font-bold tracking-[-0.01em] text-ink uppercase">
                      {previewService.title}
                    </span>
                    <span className="font-mono-meta text-[9px] tracking-[0.14em] text-stone uppercase">
                      {String(previewIndex + 1).padStart(2, '0')} / 06
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {previewService.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-ink/12 bg-paper px-2.5 py-1 font-mono-meta text-[9px] tracking-[0.08em] text-stone uppercase"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
