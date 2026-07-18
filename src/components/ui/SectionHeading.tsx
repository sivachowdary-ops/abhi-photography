'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  fadeSlideUp,
  staggerContainer,
  viewportOnce,
  reducedMotionFade,
} from '@/lib/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const variants = prefersReducedMotion ? reducedMotionFade : fadeSlideUp;

  const alignmentClasses =
    align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`max-w-3xl ${alignmentClasses} mb-12 lg:mb-16 ${className}`}
    >
      {/* Eyebrow */}
      <motion.p
        variants={variants}
        className="text-accent-gold uppercase tracking-[0.15em] text-[0.8125rem] font-body font-medium mb-4"
      >
        {eyebrow}
      </motion.p>

      {/* Main Heading */}
      <motion.h2
        variants={variants}
        className="font-display text-section-h2 text-text-primary"
      >
        {heading}
      </motion.h2>

      {/* Optional Subtitle */}
      {subtitle && (
        <motion.p
          variants={variants}
          className="mt-4 text-text-secondary text-base lg:text-lg leading-relaxed font-body"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
