const DEFAULT_SITE_URL = 'http://localhost:3000';

/**
 * Returns the normalized public base URL (no trailing slash).
 * Driven exclusively by NEXT_PUBLIC_SITE_URL so cpuhouse.com.br is never hardcoded.
 */
export function getSiteUrl(): string {
  // On Vercel, fall back to the system var holding the production domain (e.g. "cpuhouse.com.br")
  // so canonical/sitemap/JSON-LD never ship as localhost when NEXT_PUBLIC_SITE_URL is unset.
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (!raw) {
    return DEFAULT_SITE_URL;
  }

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(withProtocol);
    const pathname = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.origin}${pathname}`;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

/**
 * Joins getSiteUrl() with a leading-slash normalized path (no trailing slash except root).
 */
export function absoluteUrl(path = '/'): string {
  const base = getSiteUrl();
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') {
    return base;
  }
  const normalized = `/${trimmed.replace(/^\/+/, '').replace(/\/+$/, '')}`;
  return `${base}${normalized}`;
}
