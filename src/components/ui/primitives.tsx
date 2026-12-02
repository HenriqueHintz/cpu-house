import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ExternalLink, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

type ButtonVariant = 'primary' | 'secondary' | 'link' | 'onDark';

const BUTTON_BASE =
  'inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'h-12 2xl:h-13 rounded-xl bg-brand px-6 2xl:px-7 text-base 2xl:text-[17px] text-brand-foreground shadow-[0_1px_2px_rgba(11,79,108,0.16),0_10px_22px_-10px_rgba(11,79,108,0.4)] hover:bg-brand-hover hover:-translate-y-0.5',
  secondary:
    'h-12 2xl:h-13 rounded-xl border border-border bg-surface px-6 2xl:px-7 text-base 2xl:text-[17px] text-foreground shadow-2xs hover:bg-muted hover:border-border-strong',
  link: 'group text-base 2xl:text-[17px] font-semibold text-brand-ink hover:underline underline-offset-4',
  onDark:
    'h-12 2xl:h-13 rounded-xl bg-white px-6 2xl:px-7 text-base 2xl:text-[17px] font-semibold text-petroleum-deep shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)] hover:bg-surface-tint hover:-translate-y-0.5 focus-visible:ring-white focus-visible:ring-offset-petroleum-deep',
};

export function ButtonLink({
  href,
  variant = 'primary',
  external = false,
  arrow = false,
  children,
  className = '',
}: {
  href: string;
  variant?: ButtonVariant;
  external?: boolean;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const classes = `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${className}`;
  const icon = arrow ? (
    <ArrowRight
      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
      strokeWidth={1.6}
      aria-hidden="true"
    />
  ) : external ? (
    <ExternalLink className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
  ) : null;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}

export function Card({
  href,
  external = false,
  className = '',
  children,
}: {
  href?: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <SpotlightCard href={href} external={external} className={className}>
      {children}
    </SpotlightCard>
  );
}

export function CardLinkLabel({ children }: { children: ReactNode }) {
  return (
    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm 2xl:text-[15px] font-semibold text-brand-ink">
      {children}
      <ArrowRight
        className="h-4 w-4 transition-transform duration-150 group-hover/card:translate-x-1"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm 2xl:text-[15px] font-semibold tracking-tight text-brand-ink">
      {children}
    </p>
  );
}

export function Section({
  id,
  tone = 'default',
  eyebrow,
  title,
  intro,
  children,
  className = '',
}: {
  id?: string;
  tone?: 'default' | 'alt' | 'tint';
  eyebrow?: string;
  title?: string;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const toneClass =
    tone === 'alt'
      ? 'bg-background-alt'
      : tone === 'tint'
        ? 'bg-surface-tint'
        : 'bg-background';

  return (
    <section id={id} className={`py-12 md:py-16 2xl:py-20 ${toneClass} ${className}`}>
      <div className="site-container">
        {(eyebrow || title || intro) && (
          <div className="mb-8 max-w-[64ch] md:mb-10 2xl:mb-12">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && (
              <h2 className="heading-section mt-1.5 font-bold text-foreground">
                {title}
              </h2>
            )}
            {intro && (
              <div className="mt-2.5 text-base 2xl:text-lg leading-relaxed text-muted-foreground">
                {intro}
              </div>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-border bg-white">
      <div className="site-container py-14 md:py-20 2xl:py-24">
        <div className="max-w-[74ch]">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="heading-page mt-2 font-bold text-foreground">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lead mt-5 max-w-[64ch] text-muted-foreground">{subtitle}</p>
          )}
          {children && <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>}
        </div>
      </div>
    </header>
  );
}

export function CtaBlock({
  title,
  text,
  label = 'Agendar consultoria',
  href,
}: {
  title: string;
  text: string;
  label?: string;
  href: string;
}) {
  return (
    <section className="bg-background py-14 md:py-20 2xl:py-24">
      <div className="site-container">
        <div className="grid items-center gap-8 rounded-3xl bg-petroleum-deep px-6 py-10 text-white shadow-[0_24px_54px_-28px_rgba(7,42,59,0.55)] sm:px-10 md:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:px-14 2xl:px-16 2xl:py-16">
          <div>
            <h2 className="heading-section font-bold text-white">
              {title}
            </h2>
            <p className="text-lead mt-4 max-w-[58ch] text-[#D4E7F2]">
              {text}
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <ButtonLink href={href} variant="onDark" external>
              {label}
            </ButtonLink>
            <a
              href="tel:+5571981797556"
              className="inline-flex items-center gap-2 text-sm 2xl:text-[15px] font-medium text-[#CBE4F2] transition-colors hover:text-white hover:underline"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#7DD3FC]" strokeWidth={1.6} aria-hidden="true" />
              <span className="tabular-nums">Ou ligue: (71) 98179-7556 · Lauro de Freitas, BA</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs 2xl:text-[13px] font-medium text-foreground">
      {children}
    </span>
  );
}

export function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="mb-4 inline-flex h-11 w-11 2xl:h-12 2xl:w-12 items-center justify-center rounded-xl border border-brand/15 bg-surface-tint text-brand-ink transition-colors duration-200 group-hover/card:bg-brand group-hover/card:text-brand-foreground">
      {children}
    </span>
  );
}

export function TeamCard({
  name,
  role,
  bio,
  photo,
  linkedin,
}: {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  linkedin: string;
}) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
  return (
    <article className="card-surface flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-5 2xl:p-6">
      <div>
        <div className="flex items-center gap-3.5">
          <div className="relative h-16 w-16 2xl:h-20 2xl:w-20 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
            {photo ? (
              <Image
                src={photo}
                alt={`Foto de ${name}, ${role} da CPU House`}
                width={96}
                height={96}
                loading="eager"
                className="h-full w-full rounded-full object-cover object-top"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-full w-full items-center justify-center bg-surface-tint font-mono text-lg font-semibold text-brand-ink"
              >
                {initials}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-base 2xl:text-lg font-bold text-foreground">{name}</h3>
            <p className="mt-0.5 text-xs 2xl:text-sm font-medium text-brand-ink">{role}</p>
          </div>
        </div>
        {bio && (
          <p className="mt-3 text-sm 2xl:text-[15px] leading-snug text-muted-foreground">
            {bio}
          </p>
        )}
      </div>

      <div className="mt-4 border-t border-border/80 pt-3">
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`LinkedIn de ${name}`}
          className="inline-flex items-center gap-1 text-xs 2xl:text-sm font-semibold text-brand-ink transition-colors hover:underline"
        >
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function BrowserMockup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_18px_42px_-22px_rgba(15,23,42,0.16)]">
      <div className="flex items-center gap-2 border-b border-border bg-muted/80 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
        <span className="ml-3 truncate rounded bg-surface px-2.5 py-0.5 font-mono text-xs text-muted-foreground border border-border/70">
          {title}
        </span>
      </div>
      <div className="p-5 2xl:p-7">{children}</div>
    </figure>
  );
}
