'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { packages, Package } from '@/data/packages';
import { cardStagger, cardItem, viewportOnce } from '@/lib/animations';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { whatsappLink } from '@/data/site-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function PackagesSection() {
  const prefersReducedMotion = useReducedMotion();

  // SVG Icons based on type
  const renderIcon = (type: string) => {
    switch (type) {
      case 'camera':
        return (
          <svg className="w-5 h-5 text-accent-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        );
      case 'video':
        return (
          <svg className="w-5 h-5 text-accent-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        );
      case 'album':
        return (
          <svg className="w-5 h-5 text-accent-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
      default: // live, drone, extras
        return (
          <svg className="w-5 h-5 text-accent-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        );
    }
  };

  return (
    <section id="packages" className="section-padding bg-bg-primary overflow-hidden">
      <div className="container-main">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR PACKAGES"
          heading="Choose Your Perfect Package"
          subtitle="Select from our carefully tailored service tiers to suit your event, styled to cover your specific needs without compromise."
        />

        {/* Pricing Cards Grid */}
        <motion.div
          variants={cardStagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-8"
        >
          {packages.map((pkg: Package) => {
            const isFeatured = pkg.featured;

            return (
              <motion.div
                key={pkg.name}
                variants={prefersReducedMotion ? {} : cardItem}
                className={`relative flex flex-col justify-between rounded-card p-8 bg-bg-secondary border transition-all duration-500 group ${
                  isFeatured
                    ? 'border-accent-gold shadow-[0_0_25px_rgba(201,162,75,0.12)] md:-translate-y-2'
                    : 'border-accent-gold-muted/10 hover:border-accent-gold-muted/30'
                } hover:shadow-[0_10px_30px_rgba(0,0,0,0.4)]`}
              >
                {/* Featured Badge */}
                {isFeatured && (
                  <span className="absolute top-0 right-8 -translate-y-1/2 bg-accent-gold text-bg-primary text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                <div>
                  {/* Package Name */}
                  <h3 className="font-display text-2xl lg:text-3xl font-bold tracking-wide mb-6 group-hover:text-accent-gold transition-colors duration-300">
                    {pkg.name}
                  </h3>

                  {/* Divider */}
                  <div className="h-[1px] w-full bg-accent-gold-muted/20 mb-6" />

                  {/* Inclusion Inclusions */}
                  <ul className="space-y-4 mb-8">
                    {pkg.inclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        {renderIcon(item.icon)}
                        <span className="font-body text-text-secondary text-sm leading-relaxed">
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call To Action - Price Area replaced by a large Contact Now button */}
                <div className="mt-auto">
                  <div className="mb-4">
                    <p className="text-xs text-text-muted uppercase tracking-widest mb-1 font-body">Price</p>
                    <p className="font-display text-text-primary text-xl font-bold">{pkg.price}</p>
                  </div>
                  <Button
                    variant={isFeatured ? 'gold' : 'outline'}
                    href={whatsappLink(pkg.ctaMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center flex justify-center items-center"
                  >
                    Contact Now
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
