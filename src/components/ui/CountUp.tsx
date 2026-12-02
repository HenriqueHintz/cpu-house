'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function CountUp({
  to,
  prefix = '',
  suffix = '',
  delayMs = 0,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduced) return;

    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let delayTimer: number | null = null;
    let triggered = false;

    const startAnimation = () => {
      if (triggered) return;
      triggered = true;

      delayTimer = window.setTimeout(() => {
        setVisible(true);
        const duration = 1450;
        const startTime = performance.now();

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          setValue(Math.round(eased * to));

          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setValue(to);
          }
        };

        rafId = window.requestAnimationFrame(tick);
      }, delayMs);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (delayTimer !== null) window.clearTimeout(delayTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [to, delayMs, reduced]);

  return (
    <span
      ref={ref}
      style={{
        transitionProperty: 'transform, opacity',
        transitionDuration: reduced ? '0ms' : '700ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`inline-block origin-left will-change-transform ${
        reduced || visible
          ? 'translate-y-0 scale-100 opacity-100'
          : 'translate-y-6 scale-[0.82] opacity-0'
      }`}
    >
      {prefix}
      {reduced ? to : value}
      {suffix}
    </span>
  );
}
