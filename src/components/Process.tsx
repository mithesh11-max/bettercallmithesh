import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STAGES } from '../data/portfolioData';
import { EASE_OUT } from '../lib/motion';
import { SectionLabel } from './SectionLabel';
import { SplitReveal } from './SplitReveal';

gsap.registerPlugin(ScrollTrigger);

export const Process: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setActiveStage(PROCESS_STAGES.length - 1);
      return;
    }

    const track = trackRef.current;
    const desktopLine = desktopLineRef.current;
    const mobileLine = mobileLineRef.current;
    if (!track) return;

    const lastIndex = PROCESS_STAGES.length - 1;
    const updateStage = (progress: number) => {
      const next = Math.min(lastIndex, Math.max(0, Math.floor(progress * PROCESS_STAGES.length)));
      setActiveStage(next);
    };

    const mm = gsap.matchMedia();

    // Desktop: horizontal line drawn left → right across the four columns.
    mm.add('(min-width: 1024px)', () => {
      if (!desktopLine) return;
      gsap.fromTo(
        desktopLine,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top 74%',
            end: 'bottom 74%',
            scrub: 0.55,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateStage(self.progress),
          },
        }
      );
    });

    // Mobile / tablet: vertical line drawn top → bottom alongside stacked stages.
    mm.add('(max-width: 1023px)', () => {
      if (!mobileLine) return;
      gsap.fromTo(
        mobileLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top 80%',
            end: 'bottom 88%',
            scrub: 0.55,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateStage(self.progress),
          },
        }
      );
    });

    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

    // Keep ScrollTrigger positions accurate when lazy images or accordions resize the page.
    let resizeRaf = 0;
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
          cancelAnimationFrame(resizeRaf);
          resizeRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
        })
        : null;
    ro?.observe(document.body);

    return () => {
      cancelAnimationFrame(refreshFrame);
      cancelAnimationFrame(resizeRaf);
      ro?.disconnect();
      mm.revert();
      if (desktopLine) gsap.set(desktopLine, { clearProps: 'transform' });
      if (mobileLine) gsap.set(mobileLine, { clearProps: 'transform' });
    };
  }, [prefersReducedMotion]);

  const currentStage = PROCESS_STAGES[activeStage];

  return (
    <section
      id="process"
      data-nav-theme="dark"
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-32 lg:py-36"
    >
      {/* Faint editorial column guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(243,239,231,0.035) 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionLabel
          index="04"
          title="Process"
          meta="Four stages · Brief to launch"
          tone="dark"
        />

        {/* Opener */}
        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2
            id="process-heading"
            className="font-display text-[clamp(2rem,7vw,7.2rem)] leading-[0.88] font-black tracking-[-0.055em] uppercase sm:leading-[0.84] lg:col-span-8"
          >
            <SplitReveal
              lines={['A CLEAR PROCESS.', 'A CONFIDENT result.']}
              accentWord="result."
              lineClassNames={['', 'md:pl-[7vw]']}
              stagger={0.06}
            />
          </h2>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="max-w-sm text-sm leading-[1.75] text-paper/65 sm:text-[15px]">
              No black boxes and no endless revisions — a calm, linear rhythm that carries a
              project from first conversation to launch day.
            </p>
          </div>
        </div>

        {/* Current stage read-out */}
        <div className="mt-14 flex flex-col gap-3 border-t border-paper/12 pt-5 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2 font-mono-meta text-[10px] tracking-[0.16em] text-fog uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent"
            />
            Current stage
          </span>

          <div className="flex items-baseline" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currentStage.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1"
              >
                <span className="font-mono-meta text-[10px] tracking-[0.16em] text-accent">
                  {currentStage.number}
                </span>
                <span className="font-display text-base font-bold tracking-[0.03em] text-paper uppercase">
                  {currentStage.title}
                </span>
                <span className="font-mono-meta text-[10px] tracking-[0.14em] text-fog uppercase">
                  — {currentStage.focus}
                </span>
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Drawn progress track + stages */}
        <div ref={trackRef} className="relative mt-8">
          {/* Desktop horizontal hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 left-0 hidden h-px bg-paper/15 lg:block"
          >
            <div
              ref={desktopLineRef}
              className="absolute inset-0 origin-left bg-accent"
              style={{ transform: prefersReducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
            />
          </div>

          {/* Mobile vertical hairline */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-paper/15 lg:hidden"
          >
            <div
              ref={mobileLineRef}
              className="absolute inset-0 origin-top bg-accent"
              style={{ transform: prefersReducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
            />
          </div>

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STAGES.map((stage, index) => {
              const isCurrent = !prefersReducedMotion && index === activeStage;
              const isDone = prefersReducedMotion || index < activeStage;
              const isEmphasized = prefersReducedMotion || index <= activeStage;

              return (
                <li
                  key={stage.number}
                  onClick={() => setActiveStage(index)}
                  className="relative cursor-pointer pr-2 pl-9 sm:pl-10 lg:pt-10 lg:pr-6 lg:pl-0"
                >
                  {/* Node on the track */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-500 ${isCurrent
                        ? 'scale-110 border-accent bg-accent shadow-[0_0_0_5px_rgba(255,75,38,0.2)]'
                        : isDone
                          ? 'border-accent bg-ink'
                          : 'border-paper/25 bg-ink'
                      } lg:top-[-7px]`}
                  >
                    {isDone && !isCurrent ? (
                      <span className="h-1 w-1 rounded-full bg-accent" />
                    ) : null}
                  </span>

                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-mono-meta text-[10px] tracking-[0.16em] uppercase transition-colors duration-500 ${isEmphasized ? 'text-accent' : 'text-fog'
                        }`}
                    >
                      {stage.number}
                    </span>
                    <span aria-hidden="true" className="h-px w-5 bg-paper/20" />
                    <span className="font-mono-meta text-[9px] tracking-[0.14em] text-paper/40 uppercase">
                      {stage.focus}
                    </span>
                  </div>

                  <h3
                    className={`mt-3.5 font-display text-[clamp(1.75rem,4vw,3.5rem)] leading-[0.92] font-black tracking-[-0.045em] uppercase transition-colors duration-500 sm:mt-4 sm:leading-[0.9] ${isEmphasized ? 'text-paper' : 'text-paper/40'
                      }`}
                  >
                    {stage.title}
                  </h3>

                  <p
                    className={`mt-4 max-w-xs text-sm leading-[1.75] transition-colors duration-500 ${isEmphasized ? 'text-paper/65' : 'text-paper/35'
                      }`}
                  >
                    {stage.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
