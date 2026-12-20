import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { POPULAR_SEARCH_GROUPS } from '../data/seoPages';
import { EASE_OUT } from '../lib/motion';

interface PopularSearchesProps {
  onNavigate: (path: string) => void;
  activeSlug?: string;
}

export const PopularSearches: React.FC<PopularSearchesProps> = ({
  onNavigate,
  activeSlug,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');
  const [mobileExpandedId, setMobileExpandedId] = useState<string>(POPULAR_SEARCH_GROUPS[0].id);

  const visibleGroups =
    selectedGroupId === 'all'
      ? POPULAR_SEARCH_GROUPS
      : POPULAR_SEARCH_GROUPS.filter((g) => g.id === selectedGroupId);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(`/${slug}`);
  };

  return (
    <section
      id="popular-searches"
      data-nav-theme="dark"
      aria-labelledby="popular-searches-heading"
      className="relative border-t border-paper/10 bg-ink py-16 text-paper sm:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="flex flex-col gap-6 border-b border-paper/12 pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono-meta text-[10px] tracking-[0.16em] text-accent uppercase">
              Service Directory
            </p>
            <h2
              id="popular-searches-heading"
              className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-paper sm:text-3xl"
            >
              Popular Searches
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-paper/60 sm:text-[15px]">
              Explore website design, development and digital experiences crafted for businesses,
              brands and ambitious ideas.
            </p>
          </div>

          {/* Clean topic filter pills for desktop/tablet */}
          <div
            className="hidden flex-wrap gap-1.5 sm:flex lg:max-w-xl lg:justify-end"
            role="group"
            aria-label="Filter popular search categories"
          >
            <button
              type="button"
              onClick={() => setSelectedGroupId('all')}
              data-cursor="pointer"
              className={`rounded-full px-3 py-1.5 font-mono-meta text-[10px] tracking-[0.1em] uppercase transition-colors duration-200 ${
                selectedGroupId === 'all'
                  ? 'bg-accent text-white'
                  : 'border border-paper/15 text-paper/65 hover:border-paper/45 hover:text-paper'
              }`}
            >
              All
            </button>
            {POPULAR_SEARCH_GROUPS.map((group) => {
              const active = selectedGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedGroupId(group.id)}
                  data-cursor="pointer"
                  className={`rounded-full px-3 py-1.5 font-mono-meta text-[10px] tracking-[0.1em] uppercase transition-colors duration-200 ${
                    active
                      ? 'bg-accent text-white'
                      : 'border border-paper/15 text-paper/65 hover:border-paper/45 hover:text-paper'
                  }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Desktop & Tablet: compact horizontally flowing keyword rows with vertical dividers */}
        <div className="mt-8 hidden space-y-6 sm:block">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-3 border-b border-paper/8 pb-5 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-baseline"
            >
              <h3 className="font-mono-meta text-[10px] tracking-[0.14em] text-fog uppercase lg:col-span-3">
                {group.title}
              </h3>

              <div className="flex flex-wrap items-center gap-y-2 text-[13px] leading-relaxed lg:col-span-9">
                {group.links.map((item, idx) => {
                  const isCurrent = activeSlug === item.slug;
                  return (
                    <React.Fragment key={`${group.id}-${item.label}`}>
                      <a
                        href={`/${item.slug}`}
                        onClick={(e) => handleLinkClick(e, item.slug)}
                        data-cursor="pointer"
                        className={`transition-colors duration-200 hover:text-accent ${
                          isCurrent ? 'text-accent' : 'text-paper/70'
                        }`}
                      >
                        {item.label}
                      </a>
                      {idx < group.links.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="mx-3 inline-block h-3 w-px bg-paper/15 align-middle"
                        />
                      ) : null}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: clean collapsible keyword groups */}
        <div className="mt-6 divide-y divide-paper/10 border-b border-paper/10 sm:hidden">
          {POPULAR_SEARCH_GROUPS.map((group) => {
            const isOpen = mobileExpandedId === group.id;
            return (
              <div key={group.id} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setMobileExpandedId(isOpen ? '' : group.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 py-1 text-left"
                >
                  <span className="font-mono-meta text-[11px] tracking-[0.14em] text-paper/85 uppercase">
                    {group.title}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 text-accent transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen ? (
                  <div className="mt-3 flex flex-wrap items-center gap-y-2 pb-1 text-[13px] leading-relaxed">
                    {group.links.map((item, idx) => (
                      <React.Fragment key={`${group.id}-m-${item.label}`}>
                        <a
                          href={`/${item.slug}`}
                          onClick={(e) => handleLinkClick(e, item.slug)}
                          className="text-paper/70 transition-colors hover:text-accent"
                        >
                          {item.label}
                        </a>
                        {idx < group.links.length - 1 ? (
                          <span
                            aria-hidden="true"
                            className="mx-2.5 inline-block h-3 w-px bg-paper/15 align-middle"
                          />
                        ) : null}
                      </React.Fragment>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
