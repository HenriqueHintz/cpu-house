'use client';

import { Fragment, useEffect, useRef } from 'react';
import { loadGsap } from '@/lib/motion/gsap';

export function WordReveal({
  text,
  as: Tag = 'h2',
  className = '',
  immediate = false,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    if (!headingRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx: { revert: () => void } | null = null;
    let disposed = false;
    void loadGsap().then(({ gsap }) => {
      if (disposed || !headingRef.current) return;
      ctx = gsap.context(() => {
        const wordNodes = headingRef.current!.querySelectorAll('[data-word]');
        if (!wordNodes.length) return;

        if (immediate) {
          gsap.fromTo(
            wordNodes,
            { yPercent: 28 },
            {
              yPercent: 0,
              duration: 0.65,
              stagger: 0.035,
              ease: 'power3.out',
              clearProps: 'transform',
            }
          );
        } else {
          gsap.fromTo(
            wordNodes,
            { yPercent: 40 },
            {
              yPercent: 0,
              duration: 0.6,
              stagger: 0.03,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: headingRef.current,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }
      }, headingRef);
    });

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, [text, immediate]);

  return (
    <Tag ref={headingRef} className={className}>
      {words.map((word, idx) => (
        <Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <span data-word className="inline-block will-change-transform">
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}
