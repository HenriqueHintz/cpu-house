'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ExternalLink, Menu, X } from 'lucide-react';
import { COMPANY, NAV_ITEMS } from '@/lib/data/company';

export function Navbar() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement | null>(null);

  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const rafId = window.requestAnimationFrame(() => {
      firstDrawerLinkRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPathname(null);
        window.requestAnimationFrame(() => {
          toggleBtnRef.current?.focus();
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const toggleDrawer = () => {
    setOpenPathname((prev) => (prev === pathname ? null : pathname));
  };

  const closeDrawer = () => {
    setOpenPathname(null);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] border-b border-border bg-white/92 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'shadow-xs' : ''
      }`}
    >
      <div className="site-container flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          onClick={closeDrawer}
          className="flex items-center gap-3 rounded-lg py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="flex h-10 w-10 2xl:h-11 2xl:w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-white shadow-xs">
            <Image
              src={COMPANY.logo.src}
              alt={COMPANY.logo.alt}
              width={44}
              height={44}
              priority
              className="h-full w-full scale-[1.06] object-cover"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base 2xl:text-[17px] font-bold tracking-tight text-foreground">
              {COMPANY.name}
            </span>
            <span className="hidden text-[11px] 2xl:text-xs font-medium text-muted-foreground lg:block">
              Consultoria em TI · Desde 2007
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 2xl:gap-2 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-[42px] items-center rounded-lg px-3.5 2xl:px-4 py-2 text-sm lg:text-[15px] 2xl:text-base font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-brand/10 text-brand-ink font-semibold'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 2xl:h-12 cursor-pointer items-center gap-2 rounded-xl bg-brand px-4.5 2xl:px-5 text-sm 2xl:text-[15px] font-semibold text-brand-foreground transition-colors duration-150 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Agendar consultoria
            <ExternalLink className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={toggleDrawer}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 top-[var(--nav-h)] z-40 md:hidden">
          <div
            aria-hidden="true"
            onClick={closeDrawer}
            className="fixed inset-0 top-[var(--nav-h)] bg-foreground/20 backdrop-blur-xs"
          />
          <nav
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="relative z-10 border-b border-border bg-surface px-4 py-6 shadow-lg"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(`${item.href}/`));

                return (
                  <li key={item.href}>
                    <Link
                      ref={idx === 0 ? firstDrawerLinkRef : undefined}
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-brand/10 text-brand-ink'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-border pt-4">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeDrawer}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand-hover"
              >
                Agendar consultoria
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
