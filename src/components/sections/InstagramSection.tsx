'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site-config';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { cardStagger, cardItem, viewportOnce } from '@/lib/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const instagramPosts = [
  { src: '/images/wedding/wedding-01.webp', alt: 'Wedding ceremony' },
  { src: '/images/pre-wedding/pre-wedding-01.webp', alt: 'Pre-wedding couple' },
  { src: '/images/engagement/engagement-01.webp', alt: 'Engagement ceremony' },
  { src: '/images/haldi/haldi-01.webp', alt: 'Haldi function' },
  { src: '/images/kids/kids-01.webp', alt: 'Kids portrait' },
  { src: '/images/model-shoots/model-01.webp', alt: 'Model shoot' },
];

export default function InstagramSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="instagram" className="section-padding bg-bg-primary overflow-hidden">
      <div className="container-main space-y-16">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="FOLLOW THE JOURNEY"
          heading="On Instagram & YouTube"
          subtitle="Stay updated with our latest stories, reels, and behind-the-scenes moments from our shoots."
        />

        {/* Part 1: YouTube Video Embed */}
        <div className="relative max-w-4xl mx-auto">
          <div className="aspect-video w-full rounded-card overflow-hidden border border-accent-gold-muted/20 shadow-2xl bg-bg-secondary">
            <iframe
              src={siteConfig.social.featuredVideoEmbed}
              title="Abhi Photography Featured Video"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="mt-4 text-center">
            <a
              href={siteConfig.social.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-gold hover:text-accent-gold-light transition-colors duration-300 font-body text-sm font-semibold uppercase tracking-wider"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.107C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.388.511a3.002 3.002 0 00-2.11 2.107C0 8.053 0 12 0 12s0 3.947.502 5.837a3.002 3.002 0 002.11 2.107c1.883.51 9.388.51 9.388.51s7.505 0 9.388-.51a3.002 3.002 0 002.11-2.107C24 15.947 24 12 24 12s0-3.947-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Subscribe on YouTube
            </a>
          </div>
        </div>

        {/* Part 2: Instagram Grid */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="font-display text-text-primary text-2xl font-bold tracking-wide">
              Instagram Showcase
            </h3>
            <p className="font-body text-text-muted text-sm mt-1">
              Follow our official page{' '}
              <a
                href={siteConfig.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-gold hover:underline"
              >
                {siteConfig.social.instagram.handle}
              </a>
            </p>
          </div>

          <motion.div
            variants={cardStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {instagramPosts.map((post, idx) => (
              <motion.a
                key={idx}
                href={siteConfig.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={prefersReducedMotion ? {} : cardItem}
                className="relative aspect-square rounded-card overflow-hidden group bg-bg-secondary border border-accent-gold-muted/10"
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
                {/* Hover overlay with Instagram Icon */}
                <div className="absolute inset-0 bg-bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <svg className="w-8 h-8 text-text-primary" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <div className="flex justify-center pt-4">
            <Button
              variant="outline"
              href={siteConfig.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              Follow Us on Instagram
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
