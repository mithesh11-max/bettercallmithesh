import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { CONTACT, PROJECTS } from '../data/portfolioData';
import { SEO_PAGE_MAP, type SeoPageData } from '../data/seoPages';
import { EASE_OUT } from '../lib/motion';
import { MagneticButton } from './MagneticButton';
import { PopularSearches } from './PopularSearches';
import { RevealImage } from './RevealImage';
import { SplitReveal } from './SplitReveal';

interface ServiceLandingPageProps {
  page: SeoPageData;
  onNavigate: (path: string) => void;
}

export const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({
  page,
  onNavigate,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number>(0);

  const matchedProjects = PROJECTS.filter((p) => page.projectIds.includes(p.id));
  const relatedPages = page.relatedSlugs
    .map((slug) => SEO_PAGE_MAP[slug])
    .filter((item): item is SeoPageData => Boolean(item));

  const whatsappUrl = `${CONTACT.whatsappBase}?text=${encodeURIComponent(page.whatsappMessage)}`;

  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-paper text-ink">
      {/* Hero / Service Intro (Warm Paper) */}
      <section
        data-nav-theme="light"
        className="relative overflow-clip bg-paper pt-28 pb-16 sm:pt-36 sm:pb-24"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono-meta text-[10px] tracking-[0.14em] uppercase"
          >
            <ol className="flex flex-wrap items-center gap-2 text-stone">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleInternalLink(e, '/')}
                  data-cursor="pointer"
                  className="transition-colors hover:text-accent"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink font-medium" aria-current="page">
                {page.breadcrumbLabel}
              </li>
            </ol>

            <a
              href="/"
              onClick={(e) => handleInternalLink(e, '/')}
              data-cursor="pointer"
              className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Full Portfolio</span>
            </a>
          </nav>

          {/* Service H1 + Summary */}
          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-4 font-mono-meta text-[10px] tracking-[0.16em] text-accent uppercase">
                {page.eyebrow}
              </p>
              <h1 className="font-display text-[clamp(2rem,7.2vw,6.8rem)] leading-[0.88] font-black tracking-[-0.055em] uppercase sm:leading-[0.84]">
                <SplitReveal
                  immediate
                  lines={[page.h1, page.h1Accent]}
                  accentWord={page.h1Accent}
                  stagger={0.05}
                />
              </h1>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <p className="text-base leading-relaxed text-ink/80 sm:text-[17px]">
                {page.summary}
              </p>

              <div className="grid grid-cols-2 gap-4 border-y border-ink/15 py-4">
                <div>
                  <span className="block font-mono-meta text-[9px] tracking-[0.14em] text-stone uppercase">
                    Starting from
                  </span>
                  <span className="mt-1 block font-display text-2xl font-black tracking-[-0.03em] text-ink">
                    {page.startingPrice}
                  </span>
                </div>
                <div>
                  <span className="block font-mono-meta text-[9px] tracking-[0.14em] text-stone uppercase">
                    Typical delivery
                  </span>
                  <span className="mt-1 block font-display text-2xl font-black tracking-[-0.03em] text-ink">
                    {page.typicalTimeline}
                  </span>
                </div>
              </div>

              <MagneticButton
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                wrapperClassName="w-full sm:w-auto"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:bg-ink sm:w-auto"
              >
                <span>Enquire on WhatsApp</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>
            </div>
          </div>

          {/* Deliverables + Structured H2/H3 Benefits */}
          <div className="mt-16 grid gap-12 border-t border-ink/15 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink uppercase sm:text-3xl">
                Included in this scope
              </h2>
              <ul className="mt-6 space-y-3.5">
                {page.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
                      <Check aria-hidden="true" className="h-3 w-3" strokeWidth={2.75} />
                    </span>
                    <span className="text-sm leading-relaxed text-ink/85 sm:text-[15px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-10 lg:col-span-7">
              {page.sections.map((section) => (
                <div key={section.h2} className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink uppercase sm:text-3xl">
                      {section.h2}
                    </h2>
                    <p className="mt-2 text-sm text-stone sm:text-base">{section.intro}</p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <div
                        key={point.h3}
                        className="rounded-2xl border border-ink/12 bg-paper-soft p-5"
                      >
                        <h3 className="font-display text-base font-bold tracking-[-0.01em] text-ink">
                          {point.h3}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-stone">{point.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Shipped Portfolio Examples (Dark Ink) */}
      <section
        data-nav-theme="dark"
        aria-labelledby="relevant-work-heading"
        className="bg-ink py-20 text-paper sm:py-24"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-3 border-b border-paper/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-meta text-[10px] tracking-[0.16em] text-accent uppercase">
                Proof of work
              </p>
              <h2
                id="relevant-work-heading"
                className="mt-2 font-display text-3xl font-black tracking-[-0.04em] uppercase sm:text-4xl"
              >
                Relevant Live Projects
              </h2>
            </div>

            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#work');
              }}
              data-cursor="pointer"
              className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] tracking-[0.14em] text-paper/75 uppercase hover:text-accent"
            >
              <span>View all 8 projects</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {matchedProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, ease: EASE_OUT, delay: idx * 0.06 }}
                className="group flex flex-col"
              >
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    data-cursor-text="VIEW"
                    className="block"
                  >
                    <RevealImage
                      src={project.image}
                      alt={project.imageAlt}
                      aspectClassName="aspect-[16/10]"
                    />
                  </a>
                ) : (
                  <RevealImage
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClassName="aspect-[16/10]"
                  />
                )}

                <div className="mt-4 flex items-center justify-between font-mono-meta text-[10px] tracking-[0.14em] uppercase">
                  <span style={{ color: project.accent }}>{project.industry}</span>
                  <span className="text-paper/50">{project.statusLabel}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-paper">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-paper/65">
                  {project.description}
                </p>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="mt-4 inline-flex w-fit items-center gap-1.5 border-b border-paper/25 pb-1 font-mono-meta text-[10px] tracking-[0.14em] text-paper uppercase transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Visit website</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Related Services (Warm Paper) */}
      <section
        data-nav-theme="light"
        aria-labelledby="faq-heading"
        className="bg-paper py-20 text-ink sm:py-24"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* FAQs */}
            <div className="lg:col-span-7">
              <p className="font-mono-meta text-[10px] tracking-[0.16em] text-accent uppercase">
                Frequently Asked
              </p>
              <h2
                id="faq-heading"
                className="mt-2 font-display text-3xl font-black tracking-[-0.04em] uppercase sm:text-4xl"
              >
                Common Questions
              </h2>

              <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
                {page.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-1 text-left"
                      >
                        <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                          {faq.question}
                        </h3>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 text-accent transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen ? (
                        <p className="mt-2.5 text-sm leading-relaxed text-stone sm:text-[15px]">
                          {faq.answer}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Related Services & Direct Contact */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-3xl border border-ink/12 bg-paper-soft p-7 sm:p-8">
                <p className="font-mono-meta text-[10px] tracking-[0.16em] text-accent uppercase">
                  Related Services
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink uppercase">
                  Explore more ways to build
                </h2>
                <ul className="mt-6 divide-y divide-ink/12 border-t border-ink/12">
                  {relatedPages.map((rel) => (
                    <li key={rel.slug}>
                      <a
                        href={rel.route}
                        onClick={(e) => handleInternalLink(e, rel.route)}
                        data-cursor="pointer"
                        className="group flex items-center justify-between py-3.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                      >
                        <span>{rel.breadcrumbLabel}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 text-stone transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-ink/12 pt-6">
                  <p className="text-sm text-stone">
                    Need custom scope? Talk directly with Mithesh on WhatsApp ({CONTACT.phoneDisplay}).
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] text-paper uppercase transition-colors hover:bg-accent hover:text-white"
                  >
                    <span>Start via WhatsApp</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PopularSearches onNavigate={onNavigate} activeSlug={page.slug} />
    </div>
  );
};
