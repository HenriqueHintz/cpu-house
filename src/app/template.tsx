'use client';

import { m } from 'motion/react';

export default function Template({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ y: 6 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

import type { ReactNode } from 'react';
