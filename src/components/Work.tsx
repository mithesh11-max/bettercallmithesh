import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { CONTACT, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionLabel } from './SectionLabel';
import { SplitReveal } from './SplitReveal';
import { RevealImage } from './RevealImage';

/**
 * Per-project editorial treatment. Every project keeps the same information
 * hierarchy (meta → title → story → tags → link) but its own scale, type
 * temperament and column rhythm so the index reads like a magazine, not cards.
 */
const PRESENTATION: Record<
  string,
  {
    titleClass: string;
    imageCols: string;
    bodyCols: string;
    titleColor?: boolean;
  }
> = {
  'bamboo-brook': {
    titleClass:
      'font-serif text-[clamp(2rem,5.2vw,5.2rem)] leading-[0.94] font-normal italic tracking-[-0.025em] sm:leading-[0.9]',
    imageCols: 'lg:col-span-8 lg:col-start-1 lg:order-1',
    bodyCols: 'lg:col-span-4 lg:col-start-9 lg:order-2 lg:pt-10',
  },
  'in-design-fabrics': {
    titleClass:
      'font-display text-[clamp(1.75rem,4.4vw,4.4rem)] leading-[0.9] font-black uppercase tracking-[-0.04em] sm:leading-[0.86]',
    imageCols: 'lg:col-span-7 lg:col-start-6 lg:order-2',
    bodyCols: 'lg:col-span-5 lg:col-start-1 lg:order-1 lg:pr-4 lg:pt-8',
    titleColor: true,
  },
  'liyas-vet-clinic': {
    titleClass:
      'font-display text-[clamp(1.75rem,4.1vw,4.1rem)] leading-[0.92] font-bold uppercase tracking-[-0.03em] sm:leading-[0.9]',
    imageCols: 'lg:col-span-7 lg:col-start-1 lg:order-1',
    bodyCols: 'lg:col-span-4 lg:col-start-9 lg:order-2 lg:pt-12',
  },
  'imitation-tattoo-studio': {
    titleClass:
      'font-serif text-[clamp(1.9rem,5vw,5rem)] leading-[0.94] font-normal italic tracking-[-0.025em] sm:leading-[0.9]',
    imageCols: 'lg:col-span-7 lg:col-start-6 lg:order-2',
    bodyCols: 'lg:col-span-5 lg:col-start-1 lg:order-1 lg:pr-4 lg:pt-6',
  },
  'chandnis-academy': {
    titleClass:
      'font-display text-[clamp(1.8rem,4.5vw,4.5rem)] leading-[0.92] font-black uppercase tracking-[-0.04em] sm:leading-[0.88]',
    imageCols: 'lg:col-span-8 lg:col-start-1 lg:order-1',
    bodyCols: 'lg:col-span-4 lg:col-start-9 lg:order-2 lg:pt-10',
  },
  'ismile-dental-care': {
    titleClass:
      'font-serif text-[clamp(1.85rem,4.7vw,4.7rem)] leading-[0.94] font-normal tracking-[-0.02em] sm:leading-[0.9]',
    imageCols: 'lg:col-span-7 lg:col-start-6 lg:order-2',
    bodyCols: 'lg:col-span-5 lg:col-start-1 lg:order-1 lg:pr-4 lg:pt-12',
  },
  'rs-precision-shafts': {
    titleClass:
      'font-display text-[clamp(1.75rem,4.5vw,4.5rem)] leading-[0.92] font-black uppercase tracking-[-0.045em] sm:leading-[0.88]',
    imageCols: 'lg:col-span-8 lg:col-start-1 lg:order-1',
    bodyCols: 'lg:col-span-4 lg:col-start-9 lg:order-2 lg:pt-10',
  },
  'home-studios': {
    titleClass:
      'font-display text-[clamp(1.85rem,5vw,5rem)] leading-[0.9] font-black uppercase tracking-[-0.055em] sm:leading-[0.86]',
    imageCols: 'lg:col-span-7 lg:col-start-6 lg:order-2',
    bodyCols: 'lg:col-span-5 lg:col-start-1 lg:order-1 lg:pr-4 lg:pt-12',
  },
  'nayak-associates': {
    titleClass:
      'font-display text-[clamp(1.65rem,3.6vw,3.6rem)] leading-[0.96] font-medium uppercase tracking-[0.005em] sm:leading-[0.95]',
    imageCols: 'lg:col-span-7 lg:col-start-1 lg:order-1',
    bodyCols: 'lg:col-span-4 lg:col-start-9 lg:order-2 lg:pt-10',
  },
};

const CASE_STUDY_WHATSAPP = `${CONTACT.whatsappBase}?text=${encodeURIComponent(
  "Hi Mithesh, I'd like to know more about the Nayak Associates case study."
)}`;

const MetaRow: React.FC<{ project: ProjectItem }> = ({ project }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono-meta text-[10px] tracking-[0.16em] uppercase">
    <span className="font-medium" style={{ color: project.accent }}>
      {project.index}
    </span>
    <span aria-hidden="true" className="text-paper/25">
      /
    </span>
    <span className="text-paper/55">{project.industry}</span>
    <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-paper/15 px-2.5 py-1 text-[9px] tracking-[0.14em] text-paper/65">
      {project.archived ? (
        <Lock aria-hidden="true" className="h-2.5 w-2.5" />
      ) : (
        <span
          aria-hidden="true"
          className="h-1 w-1 rounded-full"
          style={{ backgroundColor: project.accent }}
        />
      )}
      {project.statusLabel}
    </span>
  </div>
);

const ProjectAction: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (!project.liveUrl) {
    return (
      <div className="mt-6 space-y-3">
        <p className="inline-flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2 font-mono-meta text-[10px] tracking-[0.14em] text-paper/65 uppercase">
          <Lock aria-hidden="true" className="h-3 w-3" />
          Private build · No public URL
        </p>
        <div>
          <a
            href={CASE_STUDY_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="link-line inline-flex items-center gap-1.5 font-mono-meta text-[10px] tracking-[0.16em] text-paper uppercase transition-colors duration-300 hover:text-accent"
          >
            <span>Request case study walkthrough</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="pointer"
        aria-label={`Visit ${project.title}${project.archived ? ' (archived build — opens the domain)' : ''}`}
        className="group/link inline-flex items-center gap-2 border-b border-paper/25 pb-1.5 font-mono-meta text-[10px] tracking-[0.16em] text-paper uppercase transition-colors duration-300 hover:border-[var(--project-accent)] hover:text-[var(--project-accent)]"
      >
        <span>{project.archived ? 'View archived domain' : 'Visit live website'}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        />
      </a>
      <span className="font-mono-meta text-[10px] tracking-[0.08em] text-paper/35 lowercase">
        {project.displayDomain}
      </span>
    </div>
  );
};

const ProjectEntry: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const prefersReducedMotion = useReducedMotion();
  const entryRef = useRef<HTMLElement>(null);
  const presentation = PRESENTATION[project.id];

  const { scrollYProgress } = useScroll({
    target: entryRef,
    offset: ['start end', 'center center'],
  });
  const cardLift = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.45, 1, 1]);

  return (
    <motion.article
      ref={entryRef}
      style={
        prefersReducedMotion
          ? ({ '--project-accent': project.accent } as MotionStyle)
          : ({
              '--project-accent': project.accent,
              y: cardLift,
              opacity: cardOpacity,
            } as MotionStyle)
      }
      className="group relative border-t border-paper/12 pt-6 sm:pt-8"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-8">
        {/* Visual */}
        <div className={presentation.imageCols}>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              data-cursor-text={project.archived ? 'ARCHIVED' : 'VIEW'}
              aria-label={`Open ${project.title}${project.archived ? ' archived domain' : ' live website'} in a new tab`}
              className="block outline-offset-4"
            >
              <RevealImage
                src={project.image}
                alt={project.imageAlt}
                aspectClassName={project.aspect}
                priority={project.index === '01'}
              />
            </a>
          ) : (
            <RevealImage
              src={project.image}
              alt={project.imageAlt}
              aspectClassName={project.aspect}
              priority={project.index === '01'}
            />
          )}
        </div>

        {/* Story */}
        <div className={`flex flex-col ${presentation.bodyCols}`}>
          <MetaRow project={project} />

          <h3
            className={`mt-4 text-paper ${presentation.titleClass}`}
            style={presentation.titleColor ? { color: project.accent } : undefined}
          >
            {presentation.titleColor ? (
              project.title
            ) : (
              <>
                {project.title}
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.16em] w-[0.16em] rounded-full align-baseline"
                  style={{ backgroundColor: project.accent }}
                />
              </>
            )}
          </h3>

          <p className="mt-4 max-w-md text-sm leading-[1.75] text-paper/65 sm:text-[15px]">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="inline-flex items-center gap-2 font-mono-meta text-[9.5px] tracking-[0.12em] text-paper/50 uppercase"
              >
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
                {tag}
              </li>
            ))}
          </ul>

          <ProjectAction project={project} />
        </div>
      </div>
    </motion.article>
  );
};

export const Work: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const workRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: workRef,
    offset: ['start end', 'end start'],
  });
  const headerSlide = useTransform(scrollYProgress, [0, 1], [-16, 18]);

  return (
    <section
      id="work"
      ref={workRef}
      data-nav-theme="dark"
      aria-labelledby="work-heading"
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
          index="02"
          title="Selected Work"
          meta="Nine client platforms · 2024 — 2026"
          tone="dark"
        />

        {/* Section opener */}
        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.h2
            id="work-heading"
            style={prefersReducedMotion ? undefined : { x: headerSlide }}
            className="font-display text-[clamp(2.2rem,7.8vw,7.8rem)] leading-[0.86] font-black tracking-[-0.055em] uppercase sm:leading-[0.82] lg:col-span-8"
          >
            <SplitReveal
              lines={['SELECTED', 'work.']}
              accentWord="work."
              lineClassNames={['', 'md:pl-[9vw]']}
              stagger={0.07}
            />
          </motion.h2>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="max-w-sm text-sm leading-[1.75] text-paper/65 sm:text-[15px]">
              Real websites shipped across clinics, academies, studios, luxury textiles,
              architecture, and manufacturing. Click any card to visit the live site.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono-meta text-[10px] tracking-[0.16em] text-paper/45 uppercase">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              (09) Client platforms
            </p>
          </div>
        </div>

        {/* Project index */}
        <div className="mt-14 space-y-16 sm:mt-20 sm:space-y-24 lg:space-y-28">
          {PROJECTS.map((project) => (
            <ProjectEntry key={project.id} project={project} />
          ))}
        </div>

        {/* Closing index note */}
        <div className="mt-20 flex flex-col gap-4 border-t border-paper/12 pt-6 font-mono-meta text-[10px] tracking-[0.16em] text-paper/45 uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>End of selected index — 09 / 09</span>
          <a
            href={CONTACT.whatsappGeneral}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="inline-flex items-center gap-2 text-paper transition-colors duration-300 hover:text-accent"
          >
            <span>Have a project like these?</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
