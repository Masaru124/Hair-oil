import { useEffect, useState } from "react";
import { useReducedMotion as framerUseReducedMotion } from "framer-motion";

/**
 * Hook to detect if user prefers reduced motion
 * Falls back to checking window.matchMedia for browsers without framer-motion
 */
export function useReducedMotion() {
  const prefersReducedMotion = framerUseReducedMotion();
  const [reducedMotion, setReducedMotion] = useState(
    prefersReducedMotion ?? false,
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    // Set initial value
    setReducedMotion(mediaQuery.matches);

    // Listen for changes
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return reducedMotion;
}

/**
 * Animation variants that respect reduced motion preferences
 */
export const reducedMotionVariants = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  fadeOut: {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  },
  slideUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  slideDown: {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  },
  float: {
    animate: { y: [0, -10, 0] },
  },
  pulse: {
    animate: { scale: [1, 1.05, 1] },
  },
};

/**
 * Get animation settings based on reduced motion preference
 */
export function getAnimationSettings(reducedMotion: boolean) {
  if (reducedMotion) {
    return {
      duration: 0.1,
      delay: 0,
      type: "tween" as const,
      ease: "easeOut" as const,
    };
  }
  return {
    duration: 0.6,
    delay: 0,
    type: "spring" as const,
    bounce: 0.4,
  };
}

/**
 * Stagger settings based on reduced motion preference
 */
export function getStaggerSettings(reducedMotion: boolean) {
  return {
    staggerChildren: reducedMotion ? 0.05 : 0.1,
    delayChildren: 0,
  };
}

export default useReducedMotion;
