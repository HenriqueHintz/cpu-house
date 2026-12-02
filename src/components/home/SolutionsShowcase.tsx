'use client';

import Image from 'next/image';
import { useState } from 'react';
import { CheckCircle2, Cloud, Landmark, ShieldCheck } from 'lucide-react';
import { ButtonLink, Chip } from '@/components/ui/primitives';
import { SOLUTIONS } from '@/lib/data/content';

const TAB_ICONS = {
  seguranca: ShieldCheck,
  backup: Cloud,
  ecidade: Landmark,
} as const;

export function SolutionsShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SOLUTIONS[activeIdx] ?? SOLUTIONS[0];

  return (
    <section id="solucoes" className="bg-[#082F44] py-10 text-white md:py-14 2xl:py-16">
      <div className="site-container">
        <div className="mb-5 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between md:mb-6">
          <div>
            <h2 className="heading-section font-bold text-white">Nossas soluções</h2>
            <p className="mt-1 text-sm sm:text-base 2xl:text-lg text-[#CBE4F2]">
              Segurança de rede, backup em nuvem e gestão pública em software livre.
            </p>
          </div>
        </div>

        {/* 3-tab selector */}
        <div
          role="tablist"
          aria-label="Nossas soluções"
          className="grid gap-2.5 md:grid-cols-3 lg:gap-3"
        >
          {SOLUTIONS.map((sol, idx) => {
            const isSelected = idx === activeIdx;
            const Icon = TAB_ICONS[sol.kind];
            return (
              <button
                key={sol.id}
                id={`tab-${sol.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${sol.id}`}
                onClick={() => setActiveIdx(idx)}
                className={`group flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] 2xl:px-5 2xl:py-3.5 ${
                  isSelected
                    ? 'border-white bg-white text-foreground shadow-md'
                    : 'border-[#1E5673] bg-[#0B3C56]/80 text-white hover:border-[#67E8F9]/60 hover:bg-[#0E4866]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 2xl:h-10 2xl:w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    isSelected
                      ? 'border-brand bg-brand text-brand-foreground'
                      : 'border-[#256282] bg-[#072A3B] text-[#7DD3FC]'
                  }`}
                >
                  <Icon className="h-4 w-4 2xl:h-5 2xl:w-5" strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <span
                    className={`block text-sm 2xl:text-base font-bold leading-tight ${
                      isSelected ? 'text-foreground' : 'text-white'
                    }`}
                  >
                    {sol.tag}
                  </span>
                  <span
                    className={`mt-0.5 block truncate text-xs 2xl:text-sm ${
                      isSelected ? 'text-muted-foreground' : 'text-[#CBE4F2]'
                    }`}
                  >
                    {sol.summary}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tightly fitted tabpanel: text dictates height, absolute media fills right half with zero dead whitespace */}
        <div
          id={`panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="mt-3.5 grid items-stretch overflow-hidden rounded-2xl border border-[#235D7C] bg-surface text-foreground shadow-[0_20px_48px_-26px_rgba(0,0,0,0.55)] lg:grid-cols-12"
        >
          <div className="flex flex-col justify-center p-5 sm:p-7 lg:col-span-7 2xl:p-8">
            <h3 className="text-xl sm:text-2xl 2xl:text-[26px] font-bold leading-snug tracking-tight text-foreground">
              {current.title}
            </h3>
            <p className="mt-2.5 max-w-[60ch] text-sm sm:text-base 2xl:text-[17px] leading-relaxed text-muted-foreground">
              {current.text}
            </p>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {current.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-xs sm:text-sm 2xl:text-[15px] font-medium text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {current.tech && (
              <div className="mt-4 flex flex-wrap gap-2">
                {current.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-border pt-4">
              <ButtonLink
                href={current.href}
                variant="primary"
                arrow={!current.external}
                external={current.external}
              >
                {current.ctaLabel}
              </ButtonLink>
              <ButtonLink href="/solucoes" variant="link" arrow>
                Ver todas
              </ButtonLink>
            </div>
          </div>

          <div
            className={`relative min-h-[220px] overflow-hidden border-t border-border sm:min-h-[260px] lg:col-span-5 lg:min-h-[290px] lg:border-t-0 lg:border-l ${
              current.imageFit === 'contain' ? 'bg-white' : 'bg-slate-900'
            }`}
          >
            {SOLUTIONS.map((sol, idx) => {
              const isActive = idx === activeIdx;
              const isContain = sol.imageFit === 'contain';
              return (
                <div
                  key={sol.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                  } ${isContain ? 'bg-white' : ''}`}
                >
                  <Image
                    src={sol.image}
                    alt={sol.imageAlt}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? undefined : 'eager'}
                    sizes="(max-width: 1024px) 96vw, (max-width: 1800px) 580px, 760px"
                    className={
                      isContain
                        ? 'object-contain object-center p-3 sm:p-4 2xl:p-5'
                        : 'object-cover object-center'
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
