import { expect, test } from '@playwright/test';

const PAGES = [
  '/',
  '/servicos',
  '/servicos/preventivas',
  '/solucoes',
  '/produtos/mailhost',
  '/produtos/proxy',
  '/produtos/samba_ad',
  '/empresa',
  '/faq',
  '/contato',
  '/privacidade',
  '/termos',
];

test.describe('Tier 2 — Security headers & CSP', () => {
  test('SEC-01: document responses carry the full security header set', async ({ request }) => {
    const res = await request.get('/');
    const h = res.headers();

    expect(h['x-frame-options']).toBe('DENY');
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(h['cross-origin-opener-policy']).toBe('same-origin');
    expect(h['cross-origin-resource-policy']).toBe('same-origin');
    expect(h['permissions-policy']).toContain('camera=()');
    expect(h['x-powered-by']).toBeUndefined();

    const csp = h['content-security-policy'] ?? '';
    expect(csp).toMatch(/script-src 'self' 'nonce-[A-Za-z0-9+/=]+' 'strict-dynamic'/);
    for (const directive of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'"]) {
      expect(csp).toContain(directive);
    }
    expect(h['content-security-policy-report-only']).toContain("require-trusted-types-for 'script'");
  });

  test('SEC-02: nonce is unique per request and applied to every script tag', async ({ request }) => {
    const [a, b] = await Promise.all([request.get('/'), request.get('/')]);
    const nonceOf = (csp: string) => csp.match(/'nonce-([^']+)'/)?.[1];
    const nonceA = nonceOf(a.headers()['content-security-policy'] ?? '');
    const nonceB = nonceOf(b.headers()['content-security-policy'] ?? '');
    expect(nonceA).toBeTruthy();
    expect(nonceA).not.toBe(nonceB);

    const html = await a.text();
    const scripts = html.match(/<script\b[^>]*>/g) ?? [];
    expect(scripts.length).toBeGreaterThan(0);
    for (const tag of scripts) {
      expect(tag, tag).toContain(`nonce="${nonceA}"`);
    }
  });

  test('SEC-03: static images are served with a long immutable cache', async ({ request }) => {
    const res = await request.get('/images/logo-cpuhouse-azul.jpg');
    expect(res.headers()['cache-control']).toBe('public, max-age=31536000, immutable');
  });

  test('SEC-04: no CSP or Trusted Types violations and no console errors on any page', async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { __cspViolations: string[] }).__cspViolations = [];
      document.addEventListener('securitypolicyviolation', (e) => {
        (window as unknown as { __cspViolations: string[] }).__cspViolations.push(
          `${e.disposition} ${e.effectiveDirective} ${e.blockedURI}`
        );
      });
    });
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`${page.url()}: ${msg.text()}`);
    });

    for (const path of PAGES) {
      await page.goto(path, { waitUntil: 'networkidle' });
      await page.mouse.wheel(0, 4000);
      await page.waitForTimeout(400);
      const violations = await page.evaluate(
        () => (window as unknown as { __cspViolations: string[] }).__cspViolations
      );
      expect(violations, `CSP violations on ${path}`).toEqual([]);
    }
    expect(consoleErrors).toEqual([]);
  });

  test('SEC-05: client-side navigation and interactive widgets raise no CSP/Trusted Types violations', async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { __cspViolations: string[] }).__cspViolations = [];
      document.addEventListener('securitypolicyviolation', (e) => {
        (window as unknown as { __cspViolations: string[] }).__cspViolations.push(
          `${e.disposition} ${e.effectiveDirective} ${e.blockedURI}`
        );
      });
    });
    const violations = () =>
      page.evaluate(() => (window as unknown as { __cspViolations: string[] }).__cspViolations);

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.getByRole('tab').nth(1).click();
    const nav = page.getByRole('navigation', { name: 'Navegação principal' });
    for (const label of ['Serviços', 'Soluções', 'Empresa', 'Contato']) {
      await nav.getByRole('link', { name: label }).click();
      await page.waitForLoadState('networkidle');
    }
    await page.goto('/faq', { waitUntil: 'networkidle' });
    await page.locator('main button[aria-expanded]').first().click();
    await page.setViewportSize({ width: 375, height: 812 });
    await page.getByRole('banner').getByRole('button', { name: /abrir menu/i }).click();
    await page.waitForTimeout(300);

    expect(await violations()).toEqual([]);
  });
});
