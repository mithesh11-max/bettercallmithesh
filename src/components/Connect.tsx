import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT } from '../data/portfolioData';
import { EASE_OUT, riseUp, staggerContainer } from '../lib/motion';
import { Asterisk } from './Asterisk';
import { MagneticButton } from './MagneticButton';
import { SectionLabel } from './SectionLabel';
import { SplitReveal } from './SplitReveal';

const ROW_EASE = 'ease-[cubic-bezier(0.16,1,0.3,1)]';

function formatIST(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(new Date());
}

export const Connect: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const connectRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: connectRef,
    offset: ['start end', 'end end'],
  });
  const watermarkRotate = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const watermarkScale = useTransform(scrollYProgress, [0, 1], [0.86, 1.06]);
  const headingDrift = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  const [istTime, setIstTime] = useState(() => formatIST());
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => setIstTime(formatIST()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    []
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => {
        copyTimer.current = null;
        setCopiedEmail(false);
      }, 2000);
    } catch {
      // Clipboard access can be blocked in restricted contexts — fail quietly.
    }
  };

  return (
    <section
      id="contact"
      ref={connectRef}
      data-nav-theme="dark"
      aria-labelledby="contact-heading"
      className="relative overflow-clip bg-ink pt-20 pb-12 text-paper sm:pt-32 sm:pb-16 lg:pt-36"
    >
      {/* Scroll-driven rotating brand watermark */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { rotate: watermarkRotate, scale: watermarkScale }
        }
        className="pointer-events-none absolute -right-[22%] -bottom-[26%] h-[78vw] max-h-[880px] w-[78vw] max-w-[880px]"
      >
        <Asterisk className="h-full w-full text-paper/[0.045]" />
      </motion.div>

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionLabel
          index="06"
          title="Contact"
          meta="Bengaluru, India · IST (UTC+5:30)"
          tone="dark"
        />

        {/* Cinematic headline */}
        <div className="mt-10 sm:mt-12">
          <motion.h2
            id="contact-heading"
            style={prefersReducedMotion ? undefined : { x: headingDrift }}
            className="font-display text-[clamp(1.85rem,8.2vw,8.6rem)] leading-[0.88] font-black tracking-[-0.055em] uppercase sm:leading-[0.85]"
          >
            <SplitReveal
              lines={['HAVE A GOOD IDEA?', "LET'S MAKE IT", 'extraordinary.']}
              accentWord="extraordinary."
              lineClassNames={['', 'md:pl-[7vw]', 'md:pl-[2vw]']}
              stagger={0.075}
            />
          </motion.h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Direct contact rows */}
          <motion.div
            variants={staggerContainer(0.09)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.08 }}
            className="border-t border-paper/15 lg:col-span-7"
          >
            {/* EMAIL — link + copy micro-interaction */}
            <motion.div
              variants={riseUp}
              className="group relative border-b border-paper/12"
            >
              <div className="flex items-center justify-between gap-4 py-5 sm:py-6">
                <div className="min-w-0 flex-1">
                  <span className="block font-mono-meta text-[10px] tracking-[0.16em] text-fog uppercase">
                    Email
                  </span>
                  <a
                    href={CONTACT.emailHref}
                    data-cursor="pointer"
                    className={`mt-1.5 inline-block font-display text-[clamp(1rem,2.15vw,1.85rem)] leading-tight font-bold tracking-[-0.02em] break-all text-paper transition-[color,transform] duration-500 ${ROW_EASE} group-hover:translate-x-1.5 group-hover:text-accent`}
                  >
                    {CONTACT.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  aria-label={
                    copiedEmail ? 'Email address copied' : 'Copy email address to clipboard'
                  }
                  data-cursor="pointer"
                  className={`inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 font-mono-meta text-[9px] tracking-[0.12em] uppercase transition-all duration-300 ${copiedEmail
                      ? 'border-accent bg-accent text-white'
                      : 'border-paper/20 text-paper/70 hover:border-paper/60 hover:text-paper'
                    }`}
                >
                  {copiedEmail ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : (
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <span
                aria-hidden="true"
                className={`absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ${ROW_EASE} group-hover:scale-x-100`}
              />
              <span className="sr-only" aria-live="polite">
                {copiedEmail ? 'Email address copied to clipboard' : ''}
              </span>
            </motion.div>

            {/* PHONE — tel link */}
            <motion.div variants={riseUp}>
              <a
                href={CONTACT.phoneHref}
                data-cursor="pointer"
                className={`group relative flex items-center justify-between gap-4 border-b border-paper/12 py-5 sm:py-6`}
              >
                <span className="min-w-0">
                  <span className="block font-mono-meta text-[10px] tracking-[0.16em] text-fog uppercase">
                    Phone
                  </span>
                  <span
                    className={`mt-1.5 block font-display text-[clamp(1.35rem,2.4vw,2.1rem)] leading-tight font-bold tracking-[-0.02em] text-paper transition-[color,transform] duration-500 ${ROW_EASE} group-hover:translate-x-1.5 group-hover:text-accent`}
                  >
                    {CONTACT.phoneDisplay}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/15 text-paper/60 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>

                <span
                  aria-hidden="true"
                  className={`absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ${ROW_EASE} group-hover:scale-x-100`}
                />
              </a>
            </motion.div>

            {/* WHATSAPP — wa.me link */}
            <motion.div variants={riseUp}>
              <a
                href={CONTACT.whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className={`group relative flex items-center justify-between gap-4 border-b border-paper/12 py-5 sm:py-6`}
              >
                <span className="min-w-0">
                  <span className="block font-mono-meta text-[10px] tracking-[0.16em] text-fog uppercase">
                    WhatsApp
                  </span>
                  <span
                    className={`mt-1.5 block font-display text-[clamp(1.35rem,2.4vw,2.1rem)] leading-tight font-bold tracking-[-0.02em] text-paper transition-[color,transform] duration-500 ${ROW_EASE} group-hover:translate-x-1.5 group-hover:text-accent`}
                  >
                    Message directly
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/15 text-paper/60 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>

                <span
                  aria-hidden="true"
                  className={`absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ${ROW_EASE} group-hover:scale-x-100`}
                />
              </a>
            </motion.div>

            {/* STUDIO — location + live IST clock */}
            <motion.div
              variants={riseUp}
              className="flex flex-col gap-3 border-b border-paper/12 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-6"
            >
              <div>
                <span className="block font-mono-meta text-[10px] tracking-[0.16em] text-fog uppercase">
                  Studio
                </span>
                <span className="mt-1.5 block font-display text-[clamp(1.25rem,2.3vw,2rem)] leading-tight font-bold tracking-[-0.02em] text-paper uppercase">
                  Bengaluru, India
                </span>
              </div>

              <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                <span className="font-mono-meta text-[9px] tracking-[0.14em] text-fog uppercase">
                  Local time · IST
                </span>
                <span className="rounded-full border border-paper/15 px-3 py-1.5 font-mono-meta text-xs tracking-[0.08em] text-paper tabular-nums">
                  {istTime}
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Next-step card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-paper/12 bg-ink-soft p-7 sm:p-9 lg:sticky lg:top-24">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
              />

              <div className="relative">
                <span className="font-mono-meta text-[10px] tracking-[0.16em] text-accent uppercase">
                  Next step
                </span>
                <h3 className="mt-5 font-display text-[clamp(1.75rem,2.7vw,2.45rem)] leading-[1.02] font-black tracking-[-0.035em] text-paper uppercase">
                  Tell me what you&rsquo;re building.
                </h3>
                <p className="mt-4 text-sm leading-[1.75] text-paper/65 sm:text-[15px]">
                  Share your goal and timeline on WhatsApp — direct reply from Mithesh, usually
                  within a few hours (IST).
                </p>

                <div className="mt-8">
                  <MagneticButton
                    href={CONTACT.whatsappGeneral}
                    target="_blank"
                    rel="noopener noreferrer"
                    wrapperClassName="w-full"
                    ariaLabel="Start a conversation on WhatsApp"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-[1.1rem] text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-300 hover:bg-paper hover:text-ink sm:text-xs"
                  >
                    <span>Start a conversation</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </MagneticButton>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-paper/12 pt-5 font-mono-meta text-[10px] tracking-[0.13em] text-paper/45 uppercase">
                  <p className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Accepting select projects for 2026
                  </p>
                  <p>Direct with Mithesh — no middlemen, no forms</p>
                  <p>Opens WhatsApp with a short intro prefilled</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
