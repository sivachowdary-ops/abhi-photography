'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  cardStagger,
  cardItem,
  viewportOnce,
  reducedMotionFade,
} from '@/lib/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsTouchDevice } from '@/hooks/useMediaQuery';
import { services } from '@/data/services';
import SectionHeading from '@/components/ui/SectionHeading';

export default function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  return (
    <section
      id="services"
      className="bg-bg-secondary section-padding"
    >
      <div className="container-main">
        <SectionHeading
          eyebrow="WHAT WE OFFER"
          heading="Our Photography Services"
        />

        <motion.div
          variants={prefersReducedMotion ? reducedMotionFade : cardStagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={prefersReducedMotion ? reducedMotionFade : cardItem}
            >
              <Link
                href={`/${service.slug}`}
                className="group relative block overflow-hidden rounded-card min-h-[350px] lg:min-h-[420px]"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={service.heroImage}
                    alt={service.name}
                    fill
                    className={[
                      'object-cover',
                      !isTouch
                        ? 'transition-transform duration-500 ease-out-expo group-hover:scale-[1.06]'
                        : '',
                    ].join(' ')}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Gradient Overlay */}
                <div
                  className={[
                    'absolute inset-0 bg-gradient-card',
                    !isTouch
                      ? 'transition-opacity duration-500 group-hover:opacity-80'
                      : '',
                  ].join(' ')}
                />

                {/* Bottom-aligned Text */}
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6 z-10">
                  <h3 className="font-display text-2xl text-text-primary mb-1 relative inline-block">
                    {service.name}
                    {/* Gold underline on hover (desktop) */}
                    {!isTouch && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out-expo" />
                    )}
                  </h3>
                  <p className="text-text-secondary text-sm font-body line-clamp-2">
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
