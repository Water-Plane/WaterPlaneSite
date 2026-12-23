import type { CSSProperties } from 'react';

/** Sequencing helper: delay in seconds for a drawn or popped element. */
export const at = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;
