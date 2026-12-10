'use client';

import { useReducedMotion } from 'framer-motion';

/** True when user prefers reduced motion (or hook unavailable). */
export function usePrefersReducedMotion() {
  return useReducedMotion() ?? false;
}

/**
 * Framer-motion props for scroll reveals. Opacity stays 1 so SSR / no-JS stays readable.
 * Skips motion entirely when prefers-reduced-motion.
 */
export function useReveal(y = 20, duration = 0.6) {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    return { initial: false };
  }
  return {
    initial: { opacity: 1, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration, ease: [0.22, 1, 0.36, 1] },
  };
}

export function useStaggerChild(reduced) {
  if (reduced) {
    return {};
  }
  return {
    hidden: { opacity: 1, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };
}

export function useHeroStagger(reduced) {
  if (reduced) {
    return {
      container: undefined,
      item: undefined,
      containerProps: { initial: false },
    };
  }
  return {
    container: {
      hidden: { opacity: 1 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.15 },
      },
    },
    item: {
      hidden: { opacity: 1, y: 24 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      },
    },
    containerProps: { initial: 'hidden', animate: 'visible' },
  };
}