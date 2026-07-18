'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  clipReveal,
  staggerContainer,
  cardItem,
  fadeSlideUp,
  viewportOnce,
  reducedMotionFade,
} from '@/lib/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { siteConfig } from '@/data/site-config';
import SectionHeading from '@/components/ui/SectionHeading';

const stats = [
  { value: '[PLACEHOLDER]', label: 'Years of Experience' },
  { value: '[PLACEHOLDER]', label: 'Happy Clients' },
  { value: '[PLACEHOLDER]', label: 'Shoots Completed' },
];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const variants = prefersReducedMotion ? reducedMotionFade : fadeSlideUp;

  return (
    <section
      id="about"
      className="bg-bg-primary section-padding"
    >
      <div className="container-main">
        <SectionHeading
          eyebrow="OUR STORY"
          heading="About Abhi Photography"
        />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Image with clipReveal */}
          <motion.div
            variants={prefersReducedMotion ? reducedMotionFade : clipReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative aspect-[4/5] rounded-card overflow-hidden"
          >
            <Image
              src="/images/wedding/wedding-01.webp"
              alt="About Abhi Photography — capturing cinematic wedding moments"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Right: Text + Stats */}
          <div>
            <motion.p
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="text-text-secondary text-base lg:text-lg leading-relaxed font-body mb-10"
            >
              {siteConfig.aboutText}
            </motion.p>

            {/* Stats Cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid grid-cols-3 gap-4"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={cardItem}
                  className="bg-bg-elevated border border-accent-gold-muted/20 rounded-card p-4 lg:p-6 text-center"
                >
                  <p className="font-display text-2xl lg:text-3xl text-accent-gold mb-1">
                    {stat.value}
                  </p>
                  <p className="text-text-secondary text-xs lg:text-sm font-body">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
