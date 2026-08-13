import type { CSSProperties } from 'react';

/**
 * Inline style object that also accepts CSS custom properties.
 * Used to hand geometry / crop values from data down into CSS Modules.
 */
export type StyleWithVars = CSSProperties &
  Record<`--${string}`, string | number>;
