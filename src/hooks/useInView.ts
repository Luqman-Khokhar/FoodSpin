import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export interface UseInViewOptions {
  rootMargin?: string;
  threshold?: number;
  /** Stop observing after the first intersection. Defaults to true. */
  once?: boolean;
  /** Skip observation entirely and report visible straight away. */
  disabled?: boolean;
}

/** Reveal-on-scroll primitive: returns a ref to attach and its visibility. */
export function useInView<T extends Element>(
  options: UseInViewOptions = {},
): [RefObject<T | null>, boolean] {
  const {
    rootMargin = '0px 0px -10% 0px',
    threshold = 0.15,
    once = true,
    disabled = false,
  } = options;

  const ref = useRef<T>(null);
  const [inView, setInView] = useState(disabled);

  useEffect(() => {
    if (disabled) {
      setInView(true);
      return;
    }

    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once, disabled]);

  return [ref, inView];
}
