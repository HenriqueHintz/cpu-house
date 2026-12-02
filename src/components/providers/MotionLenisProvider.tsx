'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { LazyMotion, MotionConfig } from 'motion/react';
import { loadGsap, type GsapKit } from '@/lib/motion/gsap';

const loadMotionFeatures = () => import('@/lib/motion/features').then((m) => m.default);

export function MotionLenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const kitRef = useRef<GsapKit | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let onTick: ((time: number) => void) | null = null;
    let disposed = false;

    const teardownLenis = () => {
      const kit = kitRef.current;
      if (onTick && kit) {
        kit.gsap.ticker.remove(onTick);
        onTick = null;
      }
      if (lenisRef.current) {
        if (kit) lenisRef.current.off('scroll', kit.ScrollTrigger.update);
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const initLenis = async () => {
      if (mediaQuery.matches || lenisRef.current) return;
      const [kit, { default: LenisCtor }] = await Promise.all([loadGsap(), import('lenis')]);
      kitRef.current = kit;
      if (disposed || mediaQuery.matches || lenisRef.current) return;

      const lenis = new LenisCtor({
        autoRaf: false,
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: { offset: -88 },
        stopInertiaOnNavigate: true,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', kit.ScrollTrigger.update);

      onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      kit.gsap.ticker.add(onTick);
      kit.gsap.ticker.lagSmoothing(0);
    };

    void initLenis();

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        teardownLenis();
      } else {
        void initLenis();
      }
    };

    mediaQuery.addEventListener('change', handleReducedMotionChange);

    return () => {
      disposed = true;
      mediaQuery.removeEventListener('change', handleReducedMotionChange);
      teardownLenis();
    };
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      kitRef.current?.ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
