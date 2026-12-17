import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitReveal } from './SplitReveal';

export const Connect: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="connect-heading"
      className="relative overflow-hidden bg-[#101010] text-[#F5F3EE] pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle architectural gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#FF4B26]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 flex items-center justify-between border-b border-[#292929] pb-4">
          <span className="font-mono-meta text-xs tracking-[0.16em] text-[#B8B8B2] uppercase">
            07 — LET&apos;S CONNECT
          </span>
          <span className="font-mono-meta text-xs tracking-[0.14em] text-[#FF4B26] uppercase">
            DIRECT STUDIO INQUIRIES
          </span>
        </div>

        {/* Massive Headline */}
        <h2
          id="connect-heading"
          className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.89] text-[clamp(2.7rem,8vw,8.4rem)]"
        >
          <SplitReveal
            lines={['HAVE A GOOD IDEA?', "LET'S MAKE IT", 'EXTRAORDINARY.']}
            accentWord="EXTRAORDINARY."
            accentClassName="text-[#FF4B26]"
          />
        </h2>

        {/* Supporting Copy & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-6 space-y-8">
            <p className="max-w-xl text-lg sm:text-xl leading-relaxed text-[#B8B8B2]">
              Have a project in mind? Need a website that stands out? Let&apos;s talk and create
              something worth remembering.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                href={CONTACT.whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                cursorText="WHATSAPP"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FF4B26] px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.1em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#101010]"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href={CONTACT.emailHref}
                cursorText="EMAIL"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#292929] px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.1em] text-[#F5F3EE] uppercase transition-colors duration-200 hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#101010]"
              >
                <span>SEND AN EMAIL</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          {/* Direct Contact Information Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-8">
              <div>
                <div className="font-mono-meta text-[10px] tracking-[0.14em] text-[#B8B8B2]/70 uppercase">
                  CREATIVE DEVELOPER
                </div>
                <div className="mt-1.5 font-display text-base font-semibold text-[#F5F3EE]">
                  MITHESH PRIYAN M
                </div>
              </div>

              <div>
                <div className="font-mono-meta text-[10px] tracking-[0.14em] text-[#B8B8B2]/70 uppercase">
                  LOCATION
                </div>
                <div className="mt-1.5 inline-flex items-center gap-1.5 font-display text-base font-semibold text-[#F5F3EE]">
                  <MapPin className="h-4 w-4 text-[#FF4B26]" aria-hidden="true" />
                  <span>BENGALURU, INDIA</span>
                </div>
              </div>

              <div>
                <div className="font-mono-meta text-[10px] tracking-[0.14em] text-[#B8B8B2]/70 uppercase">
                  PHONE / WHATSAPP
                </div>
                <a
                  href={CONTACT.phoneHref}
                  data-cursor="pointer"
                  className="mt-1.5 inline-flex items-center gap-1.5 font-mono-meta text-sm text-[#F5F3EE] transition-colors hover:text-[#FF4B26]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FF4B26]" aria-hidden="true" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </div>

              <div>
                <div className="font-mono-meta text-[10px] tracking-[0.14em] text-[#B8B8B2]/70 uppercase">
                  EMAIL
                </div>
                <a
                  href={CONTACT.emailHref}
                  data-cursor="pointer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[#F5F3EE] break-all transition-colors hover:text-[#FF4B26]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#FF4B26]" aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
