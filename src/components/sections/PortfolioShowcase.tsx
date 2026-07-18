'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { galleryImages, categoryLabels } from '@/data/gallery-manifest';
import SectionHeading from '@/components/ui/SectionHeading';
import CategoryFilter from '@/components/gallery/CategoryFilter';
import MasonryGallery from '@/components/gallery/MasonryGallery';
import Lightbox from '@/components/gallery/Lightbox';

export default function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);

  // Filter categories
  const categoriesList = [
    { slug: 'all', name: 'All' },
    ...Object.entries(categoryLabels).map(([slug, name]) => ({
      slug,
      name,
    })),
  ];

  // Filtered images
  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
  };

  const handleNavigate = (newIndex: number) => {
    if (newIndex >= 0 && newIndex < filteredImages.length) {
      setLightboxIndex(newIndex);
    }
  };

  return (
    <section id="portfolio" className="section-padding bg-bg-primary overflow-hidden">
      <div className="container-main">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR PORTFOLIO"
          heading="Gallery of Memories"
          subtitle="Explore our curated collection of moments captured across weddings, engagements, events, and shoots."
        />

        {/* Filter Tabs */}
        <div className="mb-10 flex justify-center">
          <CategoryFilter
            categories={categoriesList}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        {/* Gallery Grid — AnimatePresence swaps the grid when filter changes */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <MasonryGallery
                images={filteredImages}
                onImageClick={handleImageClick}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox modal for full screen view */}
      <Lightbox
        images={filteredImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxIndex >= 0}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
