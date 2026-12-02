import Link from 'next/link';
import type { ReactNode } from 'react';

export function SpotlightCard({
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
  const interactive = Boolean(href);
  const base = `card-surface group/card relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 2xl:p-8 ${
    interactive
      ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/45 hover:shadow-[0_14px_32px_-18px_rgba(11,79,108,0.18)]'
      : ''
  } ${className}`;

  if (!href) {
    return <div className={base}>{children}</div>;
  }

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={base}>
      {children}
    </Link>
  );
}
