'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { easeOutExpo } from '@/lib/animations';
import { useIsTouchDevice } from '@/hooks/useMediaQuery';
import type { GalleryImage } from '@/data/gallery-manifest';

export type { GalleryImage };

interface MasonryGalleryProps {
  images: GalleryImage[];
  onImageClick?: (index: number) => void;
}

const aspectClasses: Record<GalleryImage['aspect'], string> = {
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  landscape: 'aspect-[3/2]',
};

// Container stagger variant — fires on mount (animate), not whileInView
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

// Individual image reveal — simple, robust, no clipPath
const imageItemVariants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOutExpo,
    },
  },
};

export default function MasonryGallery({
  images,
  onImageClick,
}: MasonryGalleryProps) {
  const isTouch = useIsTouchDevice();

  if (!images || images.length === 0) {
    return (
      <div className="flex items-center justify-center py-20 text-text-muted font-body">
        No images to display
      </div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {images.map((image, index) => (
        <motion.div
          key={`${image.src}-${index}`}
          variants={imageItemVariants}
          className={`relative overflow-hidden rounded-card cursor-pointer group ${aspectClasses[image.aspect]}`}
          onClick={() => onImageClick?.(index)}
        >
          {/* Image */}
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
            className={[
              'object-cover',
              !isTouch
                ? 'transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]'
                : '',
            ].join(' ')}
          />

          {/* Hover Overlay — desktop only */}
          {!isTouch && (
            <div className="absolute inset-0 bg-bg-primary/0 group-hover:bg-bg-primary/40 transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-90 group-hover:scale-100 transition-transform">
                {/* Eye Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="w-8 h-8 text-text-primary"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}
