import { Variants, Transition } from "framer-motion";

// Standard easing curve — soft ease-out-expo feel
export const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Standard transitions
export const standardTransition: Transition = {
  duration: 0.8,
  ease: easeOutExpo,
};

export const fastTransition: Transition = {
  duration: 0.4,
  ease: easeOutExpo,
};

// ============================
// SECTION REVEAL VARIANTS
// ============================

export const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: standardTransition,
  },
};

export const fadeSlideDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: standardTransition,
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

// ============================
// STAGGER CONTAINERS
// ============================

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const clipReveal: Variants = {
  hidden: {
    clipPath: "inset(0% 100% 0% 0%)",
    opacity: 0,
    filter: "blur(8px)",
  },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      clipPath: { duration: 0.7, ease: easeOutExpo },
      opacity: { duration: 0.5, ease: easeOutExpo },
      filter: { duration: 0.6, ease: easeOutExpo, delay: 0.1 },
    },
  },
};

// Diagonal wipe variant
export const diagonalReveal: Variants = {
  hidden: {
    clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
    opacity: 0,
    filter: "blur(8px)",
  },
  visible: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      clipPath: { duration: 0.8, ease: easeOutExpo },
      opacity: { duration: 0.5, ease: easeOutExpo },
      filter: { duration: 0.6, ease: easeOutExpo, delay: 0.15 },
    },
  },
};

// ============================
// HERO ANIMATIONS
// ============================

export const kenBurns: Variants = {
  initial: { scale: 1.08 },
  animate: {
    scale: 1,
    transition: { duration: 1.2, ease: easeOutExpo },
  },
};

export const heroTextStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

export const heroTextItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOutExpo },
  },
};

// ============================
// CARD ANIMATIONS
// ============================

export const cardStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

export const cardItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

// ============================
// NAVIGATION
// ============================

export const navUnderline: Variants = {
  rest: { scaleX: 0, originX: 0.5 },
  hover: {
    scaleX: 1,
    transition: { duration: 0.3, ease: easeOutExpo },
  },
};

// ============================
// PAGE TRANSITIONS
// ============================

export const pageTransition: Variants = {
  initial: { opacity: 0, scale: 0.98 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: easeOutExpo },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.3, ease: easeOutExpo },
  },
};

// ============================
// VIEWPORT CONFIG
// ============================

export const viewportOnce = {
  once: true,
  amount: 0.2 as const,
};

export const viewportOnceSmall = {
  once: true,
  amount: 0.1 as const,
};

// ============================
// REDUCED MOTION VARIANTS
// Simple opacity fade fallback
// ============================

export const reducedMotionFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};
