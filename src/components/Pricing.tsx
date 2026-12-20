import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING_PACKAGES, getWhatsAppPackageUrl } from '../data/portfolioData';
import { EASE_OUT, riseUp, staggerContainer } from '../lib/motion';
import { MagneticButton } from './MagneticButton';
import { SectionLabel } from './SectionLabel';
import { SplitReveal } from './SplitReveal';

/* ------------------------------------------------------------------ */
/*  Animated ₹ price — counts up once when it enters the viewport      */
/* ------------------------------------------------------------------ */

const AnimatedPrice: React.FC<{ price: string; className?: string }> = ({
  price,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const numeric = Number(price.replace(/[^\d]/g, '')) || 0;
  const hasPlus = price.trim().endsWith('+');
  const [value, setValue] = useState(prefersReducedMotion ? numeric : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setValue(numeric);
      return;
    }
    const controls = animate(0, numeric, {
      duration: 1.5,
      ease: EASE_OUT,
      delay: 0.12,
      onUpdate: (latest) => setValue(Math.round(latest)),
      onComplete: () => setValue(numeric),
    });
    return () => controls.stop();
  }, [inView, prefersReducedMotion, numeric]);

  return (
    <span ref={ref} aria-label={`Starting from ${price}`} className={className}>
      <span aria-hidden="true" className="tabular-nums">
        ₹{value.toLocaleString('en-IN')}
        {hasPlus ? '+' : ''}
      </span>
    </span>
  );
};

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export const Pricing: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const pricingRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: pricingRef,
    offset: ['start end', 'end start'],
  });
  const headingDrift = useTransform(scrollYProgress, [0, 1], [-16, 18]);

  return (
    <section
      id="pricing"
      ref={pricingRef}
      data-nav-theme="light"
      aria-labelledby="pricing-heading"
      className="relative overflow-hidden bg-paper py-20 text-ink sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionLabel
          index="05"
          title="Pricing"
          meta="Transparent starting points · INR"
          tone="light"
        />

        {/* Opener */}
        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.h2
            id="pricing-heading"
            style={prefersReducedMotion ? undefined : { x: headingDrift }}
            className="font-display text-[clamp(2rem,7vw,7.2rem)] leading-[0.88] font-black tracking-[-0.055em] uppercase sm:leading-[0.84] lg:col-span-8"
          >
            <SplitReveal
              lines={['CLEAR PACKAGES.', 'SERIOUS value.']}
              accentWord="value."
              lineClassNames={['', 'md:pl-[9vw]']}
              stagger={0.06}
            />
          </motion.h2>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="max-w-sm text-sm leading-[1.75] text-stone sm:text-[15px]">
              Transparent INR starting prices. Pick a setup to message directly on WhatsApp.
            </p>
            <p className="mt-3 font-mono-meta text-[10px] tracking-[0.16em] text-stone uppercase">
              No retainers · No hidden fees
            </p>
          </div>
        </div>

        {/* Packages */}
        <motion.div
          variants={staggerContainer(0.12, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-3 lg:items-stretch lg:gap-6"
        >
          {PRICING_PACKAGES.map((pkg) => {
            const featured = Boolean(pkg.featured);

            return (
              <motion.div
                key={pkg.id}
                variants={riseUp}
                className={`flex ${featured ? 'lg:-mt-5' : ''}`}
              >
                <article
                  className={`relative flex w-full flex-col overflow-hidden rounded-3xl p-7 sm:p-8 ${featured
                    ? 'bg-ink text-paper shadow-[0_44px_90px_-46px_rgba(17,16,14,0.8)]'
                    : 'border border-ink/12 bg-paper-soft text-ink'
                    }`}
                >
                  {/* Warm glow + faint grid on the featured card */}
                  {featured ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/25 blur-3xl"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(243,239,231,0.045) 1px, transparent 1px)',
                          backgroundSize: '25% 100%',
                        }}
                      />
                    </>
                  ) : null}

                  <div className="relative flex flex-1 flex-col">
                    {/* Card header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`font-mono-meta text-[10px] tracking-[0.16em] uppercase ${featured ? 'text-accent' : 'text-stone'
                          }`}
                      >
                        {pkg.code}
                      </span>
                      {pkg.badge ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono-meta text-[9px] tracking-[0.14em] text-white uppercase">
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-white"
                          />
                          {pkg.badge}
                        </span>
                      ) : null}
                    </div>

                    {/* Tier */}
                    <div className="mt-8">
                      <h3
                        className={`font-display text-[clamp(2.2rem,3.6vw,3rem)] leading-[0.9] font-black tracking-[-0.045em] uppercase ${featured ? 'text-paper' : 'text-ink'
                          }`}
                      >
                        {pkg.tier}
                      </h3>
                      <p
                        className={`mt-3 font-mono-meta text-[10px] tracking-[0.16em] uppercase ${featured ? 'text-paper/50' : 'text-stone'
                          }`}
                      >
                        {pkg.subtitle}
                      </p>
                    </div>

                    {/* Price */}
                    <div
                      className={`mt-8 border-y py-6 ${featured ? 'border-paper/12' : 'border-ink/10'
                        }`}
                    >
                      {(() => {
                        const currentNum = Number(pkg.price.replace(/[^\d]/g, '')) || 0;
                        const origNum = pkg.originalPrice
                          ? Number(pkg.originalPrice.replace(/[^\d]/g, '')) || 0
                          : 0;
                        const discountPct =
                          origNum > currentNum
                            ? Math.round(((origNum - currentNum) / origNum) * 100)
                            : 0;

                        return (
                          <>
                            <div className="flex items-center justify-between gap-3">
                              <span
                                className={`block font-mono-meta text-[9px] tracking-[0.16em] uppercase ${featured ? 'text-paper/45' : 'text-stone'
                                  }`}
                              >
                                Starting from
                              </span>
                              {discountPct > 0 ? (
                                <span className="inline-flex items-center rounded-full border border-accent/35 bg-accent/15 px-2.5 py-0.5 font-mono-meta text-[9px] font-semibold tracking-[0.12em] text-accent uppercase">
                                  {discountPct}% OFF
                                </span>
                              ) : null}
                            </div>

                            <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                              {pkg.originalPrice ? (
                                <span
                                  aria-label={`Original price ${pkg.originalPrice}`}
                                  className={`font-display text-xl font-semibold tracking-[-0.03em] line-through decoration-accent/80 decoration-2 tabular-nums sm:text-2xl ${featured ? 'text-paper/40' : 'text-ink/40'
                                    }`}
                                >
                                  {pkg.originalPrice}
                                </span>
                              ) : null}
                              <AnimatedPrice
                                price={pkg.price}
                                className={`font-display text-[clamp(2.6rem,4.3vw,3.7rem)] leading-none font-black tracking-[-0.045em] ${featured ? 'text-paper' : 'text-ink'
                                  }`}
                              />
                            </div>
                          </>
                        );
                      })()}
                    </div>

                    {/* Inclusions */}
                    <div className="mt-7 flex-1">
                      <span
                        className={`font-mono-meta text-[9px] tracking-[0.16em] uppercase ${featured ? 'text-paper/45' : 'text-stone'
                          }`}
                      >
                        What&apos;s included
                      </span>
                      <ul className="mt-4 space-y-3">
                        {pkg.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${featured ? 'bg-accent text-white' : 'bg-ink text-paper'
                                }`}
                            >
                              <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            </span>
                            <span
                              className={`text-sm leading-snug ${featured ? 'text-paper/80' : 'text-ink/75'
                                }`}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA → WhatsApp with prefilled package message */}
                    <div className="mt-8">
                      <MagneticButton
                        href={getWhatsAppPackageUrl(pkg.tier, pkg.price)}
                        target="_blank"
                        rel="noopener noreferrer"
                        wrapperClassName="w-full"
                        ariaLabel={`Choose ${pkg.tier} package — opens WhatsApp with this package prefilled`}
                        className={`group flex w-full items-center justify-center gap-2 rounded-full px-6 py-[1.05rem] text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${featured
                          ? 'bg-accent text-white hover:bg-paper hover:text-ink'
                          : 'bg-ink text-paper hover:bg-accent hover:text-white'
                          }`}
                      >
                        <span>{pkg.ctaLabel}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </MagneticButton>
                      <p
                        className={`mt-3 text-center font-mono-meta text-[8px] leading-relaxed tracking-[0.08em] uppercase sm:text-[9px] sm:tracking-[0.12em] ${featured ? 'text-paper/40' : 'text-stone'
                          }`}
                      >
                        Opens WhatsApp with this package prefilled
                      </p>
                    </div>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footnote */}
        <div className="mt-12 flex flex-col gap-4 border-t border-ink/15 pt-6 text-sm text-stone sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl leading-relaxed">
            Every package is a starting point in INR. Final scope is confirmed after a short
            conversation — no hidden fees and no obligation.
          </p>
          <p className="font-mono-meta text-[10px] tracking-[0.14em] whitespace-nowrap text-ink/60 uppercase">
            Delivery · 5–14 days typical
          </p>
        </div>
      </div>
    </section>
  );
};
