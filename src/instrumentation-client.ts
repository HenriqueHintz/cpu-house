// Trusted Types default policy: chunks loaded on demand (GSAP, Lenis, motion features) set
// script.src, which `require-trusted-types-for 'script'` flags. Only same-origin /_next/ URLs pass.
type TrustedTypesLike = {
  defaultPolicy: unknown;
  createPolicy: (name: string, rules: { createScriptURL: (url: string) => string }) => unknown;
};

const tt = (window as unknown as { trustedTypes?: TrustedTypesLike }).trustedTypes;

if (tt && !tt.defaultPolicy) {
  try {
    tt.createPolicy('default', {
      createScriptURL: (url) => {
        const parsed = new URL(url, window.location.href);
        if (parsed.origin === window.location.origin && parsed.pathname.startsWith('/_next/')) {
          return url;
        }
        throw new TypeError(`Blocked script URL: ${url}`);
      },
    });
  } catch {
    // A default policy already exists; keep it.
  }
}
