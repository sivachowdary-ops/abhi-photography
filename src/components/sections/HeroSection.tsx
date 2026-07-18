'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  kenBurns,
  heroTextStagger,
  heroTextItem,
} from '@/lib/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { siteConfig, whatsappLink } from '@/data/site-config';
import Button from '@/components/ui/Button';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  const bgImages = [
    '/images/hero/hero-main.webp',
    '/images/wedding/wedding-02.webp',
  ];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 6000); // changes every 6 seconds
    return () => clearInterval(timer);
  }, [prefersReducedMotion, bgImages.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Parallax: 50% speed on desktop, 20% on mobile
  const parallaxFactor = isMobile ? 0.2 : 0.5;
  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${parallaxFactor * 100}%`]);

  const handleExploreGallery = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-screen min-h-screen overflow-hidden flex items-end"
    >
      {/* Background Images with Ken Burns + Parallax + Crossfade */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={prefersReducedMotion ? undefined : { y }}
      >
        {bgImages.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentBgIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <motion.div
              className="relative w-full h-full"
              variants={prefersReducedMotion ? undefined : kenBurns}
              initial="initial"
              animate="animate"
            >
              <Image
                src={src}
                alt="Cinematic wedding photography by Abhi — capturing timeless moments"
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
                quality={90}
              />
            </motion.div>
          </div>
        ))}
      </motion.div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Content */}
      <motion.div
        variants={heroTextStagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 container-main pb-16 sm:pb-20 lg:pb-24 w-full"
      >
        {/* Logotype */}
        <motion.div variants={heroTextItem} className="mb-4">
          <h1 className="font-display text-hero-h1">
            <span className="italic text-accent-gold">Abhi</span>{' '}
            <span className="text-text-primary">Photography</span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={heroTextItem}
          className="font-body text-text-secondary text-lg lg:text-xl max-w-xl mb-8"
        >
          {siteConfig.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={heroTextItem}
          className="flex flex-wrap gap-4"
        >
          <Button
            variant="gold"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Your Shoot
          </Button>
          <Button
            variant="outline"
            href="#portfolio"
            onClick={handleExploreGallery}
          >
            Explore Gallery
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
