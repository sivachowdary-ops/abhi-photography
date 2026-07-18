'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Testimonial {
  id: number;
  text: string;
  author: string;
  shootType: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    text: '[PLACEHOLDER: Client testimonial review quote goes here. Emphasize their experience, quality of work, and professionalism of the photography studio.]',
    author: '[PLACEHOLDER: Client Name 1]',
    shootType: '[PLACEHOLDER: Shoot Type 1]',
  },
  {
    id: 2,
    text: '[PLACEHOLDER: Client testimonial review quote goes here. Emphasize their experience, quality of work, and professionalism of the photography studio.]',
    author: '[PLACEHOLDER: Client Name 2]',
    shootType: '[PLACEHOLDER: Shoot Type 2]',
  },
  {
    id: 3,
    text: '[PLACEHOLDER: Client testimonial review quote goes here. Emphasize their experience, quality of work, and professionalism of the photography studio.]',
    author: '[PLACEHOLDER: Client Name 3]',
    shootType: '[PLACEHOLDER: Shoot Type 3]',
  },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const prefersReducedMotion = useReducedMotion();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const slideDuration = 6000; // 6 seconds

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      handleNext();
    }, slideDuration);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const starIcon = (
    <svg
      className="w-5 h-5 text-accent-gold"
      fill="currentColor"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  return (
    <section
      id="testimonials"
      className="section-padding bg-bg-secondary overflow-hidden"
      onMouseEnter={stopTimer}
      onMouseLeave={startTimer}
    >
      <div className="container-main relative">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="TESTIMONIALS"
          heading="Words From Our Clients"
          subtitle="Real experiences shared by clients who trusted us with their special moments."
        />

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto min-h-[300px] flex items-center justify-center">
          {/* Side navigation arrows - Desktop Only */}
          <button
            onClick={handlePrev}
            className="absolute left-0 hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-accent-gold-muted/20 bg-bg-primary/40 hover:bg-bg-primary hover:border-accent-gold text-accent-gold transition-all duration-300 z-10"
            aria-label="Previous testimonial"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-accent-gold-muted/20 bg-bg-primary/40 hover:bg-bg-primary hover:border-accent-gold text-accent-gold transition-all duration-300 z-10"
            aria-label="Next testimonial"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Testimonial Content Card */}
          <div className="w-full px-4 md:px-16 overflow-hidden py-4">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={index}
                custom={direction}
                variants={prefersReducedMotion ? {} : slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card rounded-card p-8 md:p-12 flex flex-col items-center text-center shadow-lg relative"
              >
                {/* Large Quote Mark */}
                <span className="absolute top-4 left-6 text-accent-gold-muted/15 font-display text-[8rem] leading-none pointer-events-none select-none">
                  “
                </span>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {starIcon}
                  {starIcon}
                  {starIcon}
                  {starIcon}
                  {starIcon}
                </div>

                {/* Quote Text */}
                <p className="font-body text-text-primary text-base md:text-lg italic leading-relaxed mb-8 max-w-2xl">
                  {testimonials[index].text}
                </p>

                {/* Author Info */}
                <div>
                  <h4 className="font-display text-text-primary text-xl font-bold tracking-wide">
                    {testimonials[index].author}
                  </h4>
                  <p className="font-body text-accent-gold text-xs uppercase tracking-widest mt-1">
                    {testimonials[index].shootType}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-accent-gold' : 'w-2 bg-text-muted hover:bg-text-secondary'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
