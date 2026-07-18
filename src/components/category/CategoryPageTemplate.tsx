'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getImagesByCategory } from '@/data/gallery-manifest';
import { whatsappLink } from '@/data/site-config';
import MasonryGallery from '@/components/gallery/MasonryGallery';
import Lightbox from '@/components/gallery/Lightbox';
import Button from '@/components/ui/Button';

interface CategoryPageTemplateProps {
  categorySlug: 'engagement' | 'haldi' | 'kids' | 'model-shoots' | 'pre-wedding' | 'wedding';
  categoryName: string;
  categoryDescription: string;
  categoryHeroImage: string;
  whatsappMessage: string;
}

export default function CategoryPageTemplate({
  categorySlug,
  categoryName,
  categoryDescription,
  categoryHeroImage,
  whatsappMessage,
}: CategoryPageTemplateProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);

  // Get images for this category
  const images = getImagesByCategory(categorySlug);

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
  };

  const handleNavigate = (newIndex: number) => {
    if (newIndex >= 0 && newIndex < images.length) {
      setLightboxIndex(newIndex);
    }
  };

  return (
    <div className="bg-bg-primary min-h-screen pb-24">
      {/* Category Hero Banner */}
      <div className="relative w-screen h-[60vh] md:h-[70vh] overflow-hidden flex items-end">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={categoryHeroImage}
            alt={`${categoryName} Hero`}
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={90}
          />
        </div>
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-hero" />

        {/* Hero Title */}
        <div className="relative z-10 container-main pb-12 w-full text-center md:text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-accent-gold hover:text-accent-gold-light transition-colors duration-300 mb-4 text-sm font-body uppercase tracking-wider"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          <h1 className="font-display text-hero-h1 mb-2">
            <span className="italic text-accent-gold">{categoryName.split(' ')[0]}</span>{' '}
            <span className="text-text-primary">{categoryName.split(' ').slice(1).join(' ')}</span>
          </h1>
        </div>
      </div>

      {/* Description & Gallery Section */}
      <div className="container-main pt-16">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-body text-text-secondary text-lg leading-relaxed text-balance">
            {categoryDescription}
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              variant="gold"
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.325 5.328 0 11.979 0c3.222.001 6.252 1.255 8.531 3.534 2.279 2.279 3.532 5.31 3.53 8.532-.005 6.655-5.33 11.98-11.979 11.98-2.005-.001-3.973-.5-5.74-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.793 1.452 5.568 0 10.1-4.531 10.103-10.099.002-2.699-1.047-5.234-2.951-7.138s-4.44-2.951-7.143-2.953c-5.569 0-10.103 4.532-10.106 10.101-.001 1.777.472 3.513 1.371 5.042L1.085 20.9l5.562-1.746z" />
              </svg>
              Enquire on WhatsApp
            </Button>
          </div>
        </div>

        {/* Gallery */}
        <div className="min-h-[400px]">
          <MasonryGallery
            images={images}
            onImageClick={handleImageClick}
          />
        </div>
      </div>

      {/* Sticky/Floating Category-Specific WhatsApp CTA */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="shadow-2xl"
        >
          <Button
            variant="whatsapp"
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold tracking-wider uppercase border border-white/10 shadow-lg"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.432 2.512 1.22 3.493l-.795 2.899 2.969-.779c.942.512 2.015.787 3.136.788 3.18 0 5.766-2.586 5.768-5.766 0-1.536-.599-2.981-1.687-4.07s-2.534-1.691-4.073-1.691zM11.979 0c6.649 0 12.02 5.371 12.02 12.022s-5.371 12.022-12.02 12.022c-2.003 0-3.972-.5-5.74-1.455L0 24l1.687-6.163C.647 16.033.1 13.988.1 11.979.1 5.328 5.37 0 11.979 0z" />
            </svg>
            Enquire about {categoryName.split(' ')[0]}
          </Button>
        </motion.div>
      </div>

      {/* Lightbox for Gallery */}
      <Lightbox
        images={images}
        currentIndex={lightboxIndex}
        isOpen={lightboxIndex >= 0}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
