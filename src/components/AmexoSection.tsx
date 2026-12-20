import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { AMEXO_SUGGESTED_QUESTIONS } from '../data/amexoKnowledge';
import { EASE_OUT } from '../lib/motion';
import { AmexoChat, sendAmexoMessage, useAmexoStore } from './AmexoChat';
import { SectionLabel } from './SectionLabel';
import { SplitReveal } from './SplitReveal';

const AMEXO_PILLARS = [
  { index: '01', label: 'Ask anything' },
  { index: '02', label: 'Code, writing & analysis' },
  { index: '03', label: 'Mithesh’s work & pricing' },
];

export const AmexoSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { isStreaming } = useAmexoStore();

  return (
    <section
      id="amexo"
      data-nav-theme="dark"
      aria-labelledby="amexo-heading"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-32 lg:py-36"
    >
      {/* Ambient glow + editorial column guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(243,239,231,0.03) 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionLabel
          index="06"
          title="AMEXO Assistant"
          meta="General-purpose AI"
          tone="dark"
        />

        <div className="mt-10 grid grid-cols-1 gap-12 sm:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* Left: editorial intro + suggested prompts */}
          <div className="lg:col-span-5">
            <h2
              id="amexo-heading"
              className="font-display text-[clamp(2.05rem,5.8vw,5.4rem)] leading-[0.9] font-black tracking-[-0.05em] uppercase sm:leading-[0.86]"
            >
              <SplitReveal
                lines={['MEET AMEXO.', 'YOUR DIGITAL', 'assistant.']}
                accentWord="assistant."
                lineClassNames={['', 'md:pl-[5vw]', 'md:pl-[1vw]']}
                stagger={0.06}
              />
            </h2>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.15 }}
              className="mt-7 max-w-md text-[15px] leading-[1.8] text-paper/65 sm:text-base"
            >
              Ask anything — Mithesh&rsquo;s work, services, pricing and process, or a
              completely unrelated question about science, code, writing or everyday life.
              AMEXO is a full general-purpose AI assistant, streaming thoughtful answers
              through a secure server-side gateway. No API keys ever touch the browser.
            </motion.p>

            {/* Capability pillars */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.2 }}
              className="mt-8 grid max-w-lg grid-cols-1 gap-4 border-t border-paper/10 pt-5 sm:grid-cols-3 sm:gap-3"
            >
              {AMEXO_PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <span className="block font-mono-meta text-[9px] tracking-[0.16em] text-accent uppercase">
                    {pillar.index}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-paper/70 sm:text-[13px]">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Suggested questions */}
            <div className="mt-9 space-y-3">
              <p className="font-mono-meta text-[10px] tracking-[0.16em] text-paper/45 uppercase">
                Suggested questions
              </p>
              <div className="flex flex-wrap gap-2">
                {AMEXO_SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => void sendAmexoMessage(question)}
                    data-cursor="pointer"
                    className="rounded-full border border-paper/15 bg-paper/[0.03] px-3.5 py-2 font-mono-meta text-[10px] tracking-[0.06em] text-paper/85 uppercase transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              data-cursor="pointer"
              className="link-line mt-8 inline-flex items-center gap-1.5 font-mono-meta text-[10px] tracking-[0.16em] text-paper/60 uppercase transition-colors duration-300 hover:text-accent"
            >
              <span>Prefer a real conversation? Let&rsquo;s talk</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Right: shared chat surface */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
            >
              <AmexoChat variant="panel" enableShortcut />
            </motion.div>
            <p className="mt-3 hidden text-right font-mono-meta text-[9px] tracking-[0.14em] text-paper/35 uppercase sm:block">
              Shortcut — Ctrl / ⌘ + K to jump to the input
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
