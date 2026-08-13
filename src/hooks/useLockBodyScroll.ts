import { useEffect } from 'react';

/**
 * The page itself never scrolls, but a locked body also stops iOS rubber
 * banding and any stray overflow while a dialog owns the screen.
 */
export function useLockBodyScroll(active: boolean): void {
  useEffect(() => {
    if (!active) return;

    const { body } = document;
    const previous = body.style.overflow;
    body.style.overflow = 'hidden';

    return () => {
      body.style.overflow = previous;
    };
  }, [active]);
}
