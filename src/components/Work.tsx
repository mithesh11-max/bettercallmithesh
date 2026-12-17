import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SplitReveal } from './SplitReveal';

type FilterValue = 'all' | ProjectItem['category'];

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: 'ALL WORK', value: 'all' },
  { label: 'INDUSTRY & ARCHITECTURE', value: 'industrial-architecture' },
  { label: 'BRAND & STUDIO', value: 'brand-studio' },
  { label: 'HEALTHCARE & LUXURY', value: 'healthcare-luxury' },
];

const SURFACE_STYLES: Record<
  ProjectItem['themeSurface'],
  {
    frame: string;
    chrome: string;
    chromeText: string;
    dot: string;
    aspect: string;
  }
> = {
  steel: {
    frame: 'border-[#292929] bg-[#16181D] group-hover:border-[#FF4B26]/80',
    chrome: 'border-[#292929] bg-[#111317]',
    chromeText: 'text-[#B8B8B2]',
    dot: 'bg-[#3B82F6]/60 group-hover:bg-[#FF4B26]',
    aspect: 'aspect-[16/9] lg:aspect-[21/9]',
  },
  ink: {
    frame: 'border-[#2E2E2E] bg-[#0B0B0B] group-hover:border-[#FF4B26]/80',
    chrome: 'border-[#262626] bg-[#101010]',
    chromeText: 'text-[#B8B8B2]',
    dot: 'bg-[#F5F3EE]/40 group-hover:bg-[#FF4B26]',
    aspect: 'aspect-[16/10] lg:aspect-[16/11]',
  },
  clinical: {
    frame: 'border-[#E5E5E0]/25 bg-[#0F2726] group-hover:border-[#FF4B26]',
    chrome: 'border-[#FFFFFF]/15 bg-[#0A1E1D]',
    chromeText: 'text-[#D6EAE8]',
    dot: 'bg-[#4FD1C5]/70 group-hover:bg-[#FF4B26]',
    aspect: 'aspect-[4/3] lg:aspect-[5/4]',
  },
  ivory: {
    frame: 'border-[#F5F3EE]/30 bg-[#F5F3EE] group-hover:border-[#FF4B26]',
    chrome: 'border-[#292929]/12 bg-[#EAE6DC]',
    chromeText: 'text-[#292929]',
    dot: 'bg-[#292929]/25 group-hover:bg-[#FF4B26]',
    aspect: 'aspect-[4/3] lg:aspect-[5/4]',
  },
  architectural: {
    frame: 'border-[#292929] bg-[#141413] group-hover:border-[#FF4B26]/80',
    chrome: 'border-[#292929] bg-[#111110]',
    chromeText: 'text-[#B8B8B2]',
    dot: 'bg-[#FF4B26]/70 group-hover:bg-[#FF4B26]',
    aspect: 'aspect-[16/10] lg:aspect-[16/10]',
  },
  editorial: {
    frame: 'border-[#292929] bg-[#151515]',
    chrome: 'border-[#292929] bg-[#121212]',
    chromeText: 'text-[#B8B8B2]/70',
    dot: 'bg-[#292929]',
    aspect: 'aspect-[16/10]',
  },
};

export const Work: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const getGridSpan = (layout: ProjectItem['layout']) => {
    if (activeFilter !== 'all') return 'lg:col-span-6';
    switch (layout) {
      case 'featured-full':
        return 'lg:col-span-12';
      case 'wide-left':
      case 'wide-right':
        return 'lg:col-span-7';
      case 'compact-left':
      case 'compact-right':
        return 'lg:col-span-5';
      case 'case-study':
        return 'lg:col-span-12';
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative bg-[#101010] text-[#F5F3EE] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 flex items-center justify-between border-b border-[#292929] pb-4">
          <span className="font-mono-meta text-xs tracking-[0.16em] text-[#B8B8B2] uppercase">
            02 — SELECTED WORK
          </span>
          <span className="font-mono-meta text-xs tracking-[0.14em] text-[#FF4B26] uppercase">
            05 LIVE PLATFORMS · 01 CASE STUDY
          </span>
        </div>

        {/* Title + Supporting Text + Minimal Filter Bar */}
        <div className="mb-14 sm:mb-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="work-heading"
              className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.9] text-[clamp(2.5rem,6.5vw,6.4rem)]"
            >
              <SplitReveal
                lines={['A FEW THINGS', "I'VE BUILT."]}
                accentWord="BUILT."
                accentClassName="text-[#FF4B26]"
              />
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="text-base sm:text-lg leading-relaxed text-[#B8B8B2]">
              A selection of digital experiences, brand platforms and websites developed for
              businesses across different industries.
            </p>

            {/* Minimal Category Filter */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setActiveFilter(filter.value)}
                    data-cursor="pointer"
                    className={`rounded-full px-3.5 py-1.5 font-mono-meta text-[11px] tracking-[0.1em] uppercase transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#FF4B26] text-[#FFFFFF]'
                        : 'border border-[#292929] text-[#B8B8B2] hover:border-[#F5F3EE] hover:text-[#F5F3EE]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Editorial Asymmetric Portfolio Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          {filteredProjects.map((project, idx) => {
            const surface = SURFACE_STYLES[project.themeSurface];
            const isCaseStudy = !project.liveUrl;
            const colSpanClass = getGridSpan(project.layout);
            const aspectClass = activeFilter !== 'all' ? 'aspect-[16/10]' : surface.aspect;

            const cardBody = (
              <>
                {isCaseStudy ? (
                  /* Clearly Labelled Case Study Presentation (No Invented URL) */
                  <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#292929] bg-[#141414] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[#292929] bg-[#101010]">
                      <div className="flex items-center justify-between border-b border-[#292929] px-4 py-2.5">
                        <span className="font-mono-meta text-[10px] tracking-[0.12em] text-[#B8B8B2] uppercase">
                          CASE STUDY ARCHIVE
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] tracking-[0.12em] text-[#FF4B26] uppercase">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>URL PENDING</span>
                        </span>
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#181818]">
                        <img
                          src={project.image}
                          alt={`${project.title} — ${project.industry} case study preview`}
                          loading="lazy"
                          className="h-full w-full object-cover object-left-top opacity-90"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono-meta text-[11px] tracking-[0.14em] text-[#FF4B26] uppercase">
                          {project.index}
                        </span>
                        <span className="h-px w-5 bg-[#292929]" aria-hidden="true" />
                        <span className="font-mono-meta text-[11px] tracking-[0.14em] text-[#B8B8B2] uppercase">
                          {project.industry}
                        </span>
                        <span className="rounded-full border border-[#FF4B26]/40 bg-[#FF4B26]/10 px-3 py-0.5 font-mono-meta text-[10px] tracking-[0.12em] text-[#FF4B26] uppercase">
                          CASE STUDY · LIVE LINK PENDING
                        </span>
                      </div>

                      <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#F5F3EE]">
                        {project.title}
                      </h3>

                      <p className="text-base leading-relaxed text-[#B8B8B2] max-w-xl">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#292929] px-3 py-1 font-mono-meta text-[10px] tracking-[0.1em] text-[#B8B8B2] uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Live Deployed Website Showcase with Distinct Identity per Project */
                  <>
                    <div
                      className={`overflow-hidden rounded-2xl border transition-all duration-500 ${surface.frame}`}
                    >
                      {/* Desktop Browser Chrome */}
                      <div
                        className={`flex items-center justify-between border-b px-4 py-2.5 ${surface.chrome}`}
                      >
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className={`h-2.5 w-2.5 rounded-full transition-colors ${surface.dot}`} />
                          <span className="h-2.5 w-2.5 rounded-full bg-current opacity-15" />
                          <span className="h-2.5 w-2.5 rounded-full bg-current opacity-15" />
                        </div>

                        <span
                          className={`font-mono-meta text-[10px] tracking-[0.08em] truncate max-w-[190px] sm:max-w-none ${surface.chromeText}`}
                        >
                          {project.displayDomain}
                        </span>

                        <span
                          className={`font-mono-meta text-[10px] tracking-[0.12em] uppercase ${surface.chromeText} opacity-75`}
                        >
                          {project.index} · {project.statusLabel}
                        </span>
                      </div>

                      {/* Real Deployed Screenshot */}
                      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                        <img
                          src={project.image}
                          alt={`${project.title} — ${project.industry} live website screenshot`}
                          loading="lazy"
                          className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[#101010]/0 transition-colors duration-300 group-hover:bg-[#101010]/15"
                        />
                      </div>
                    </div>

                    {/* Editorial Title & Minimal Description */}
                    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2 max-w-2xl">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono-meta text-[11px] tracking-[0.14em] text-[#FF4B26] uppercase">
                            {project.index}
                          </span>
                          <span className="h-px w-5 bg-[#292929]" aria-hidden="true" />
                          <span className="font-mono-meta text-[11px] tracking-[0.14em] text-[#B8B8B2] uppercase">
                            {project.industry}
                          </span>
                        </div>

                        <h3
                          className={`font-display font-bold tracking-[-0.025em] text-[#F5F3EE] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#FFFFFF] ${
                            project.layout === 'featured-full'
                              ? 'text-3xl sm:text-4xl lg:text-5xl'
                              : 'text-2xl sm:text-3xl'
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-base leading-relaxed text-[#B8B8B2]">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#292929] px-3 py-1 font-mono-meta text-[10px] tracking-[0.1em] text-[#B8B8B2] uppercase"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5 pt-1">
                        <span className="font-mono-meta text-xs tracking-[0.12em] text-[#B8B8B2] uppercase transition-colors group-hover:text-[#FF4B26]">
                          VISIT SITE
                        </span>
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#292929] text-[#F5F3EE] transition-all duration-300 group-hover:border-[#FF4B26] group-hover:bg-[#FF4B26] group-hover:text-[#FFFFFF] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </>
            );

            return (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.06, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpanClass} group`}
              >
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    data-cursor-text="VIEW ↗"
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4B26]"
                  >
                    {cardBody}
                  </a>
                ) : (
                  <div>{cardBody}</div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
