import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING_PACKAGES, getWhatsAppPackageUrl } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitReveal } from './SplitReveal';

export const Pricing: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative bg-[#F5F3EE] text-[#101010] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 flex items-center justify-between border-b border-[#292929]/15 pb-4">
          <span className="font-mono-meta text-xs tracking-[0.16em] text-[#292929] uppercase">
            05 — WORK TOGETHER
          </span>
          <span className="font-mono-meta text-xs tracking-[0.14em] text-[#292929]/70 uppercase">
            TRANSPARENT STARTING TIERS
          </span>
        </div>

        <div className="mb-14 sm:mb-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2
              id="pricing-heading"
              className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.9] text-[clamp(2.5rem,6.5vw,6.4rem)]"
            >
              <SplitReveal
                lines={['THE RIGHT SETUP', 'FOR YOUR NEXT IDEA.']}
                accentWord="IDEA."
                accentClassName="text-[#FF4B26]"
              />
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-base sm:text-lg leading-relaxed text-[#292929]">
              All packages are starting prices and project-scoped. Pick a setup to start a direct
              conversation on WhatsApp.
            </p>
          </div>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);
            const whatsappHref = getWhatsAppPackageUrl(`${pkg.tier} (${pkg.subtitle})`, pkg.price);

            return (
              <motion.article
                key={pkg.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 sm:p-9 transition-transform duration-300 hover:-translate-y-1 ${
                  isFeatured
                    ? 'border-[#101010] bg-[#101010] text-[#F5F3EE] shadow-2xl'
                    : 'border-[#292929]/15 bg-[#FFFFFF] text-[#101010]'
                }`}
              >
                <div>
                  {/* Package Top Row */}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono-meta text-[11px] tracking-[0.14em] uppercase ${
                        isFeatured ? 'text-[#B8B8B2]' : 'text-[#292929]/70'
                      }`}
                    >
                      {pkg.code} — {pkg.tier}
                    </span>

                    {pkg.badge && (
                      <span className="rounded-full bg-[#FF4B26] px-3 py-1 font-mono-meta text-[10px] font-medium tracking-[0.12em] text-[#FFFFFF] uppercase">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  {/* Subtitle & Price */}
                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] uppercase">
                    {pkg.subtitle}
                  </h3>

                  <div className="mt-6 flex items-baseline gap-2 border-b pb-6 border-current/15">
                    <span className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em]">
                      {pkg.price}
                    </span>
                    <span
                      className={`font-mono-meta text-[11px] uppercase ${
                        isFeatured ? 'text-[#B8B8B2]' : 'text-[#292929]/65'
                      }`}
                    >
                      STARTING
                    </span>
                  </div>

                  {/* Included Deliverables */}
                  <ul className="mt-7 space-y-3.5">
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex items-start gap-3 text-sm sm:text-[15px]">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? 'bg-[#FF4B26]/20 text-[#FF4B26]'
                              : 'bg-[#101010]/8 text-[#FF4B26]'
                          }`}
                        >
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className={isFeatured ? 'text-[#F5F3EE]/90' : 'text-[#292929]'}>
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Package CTA */}
                <div className="mt-10 pt-4">
                  <MagneticButton
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    cursorText="SELECT"
                    className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
                      isFeatured
                        ? 'bg-[#FF4B26] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#101010]'
                        : 'bg-[#101010] text-[#F5F3EE] hover:bg-[#FF4B26] hover:text-[#FFFFFF]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Restrained Pricing Footnote */}
        <p className="mt-8 text-center font-mono-meta text-xs tracking-[0.08em] text-[#292929]/75 uppercase">
          All packages are starting prices and project-scoped · Direct WhatsApp consultation included
        </p>
      </div>
    </section>
  );
};
