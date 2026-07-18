'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Category {
  slug: string;
  name: string;
}

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  // Ensure "All" is always first
  const allCategories: Category[] = [
    { slug: 'all', name: 'All' },
    ...categories.filter((c) => c.slug !== 'all'),
  ];

  return (
    <div className="relative w-full">
      {/* Mobile-only scroll hint */}
      <div className="flex items-center justify-between text-text-muted text-[10px] tracking-widest uppercase mb-2 px-1 sm:hidden opacity-80">
        <span>Categories</span>
        <span className="flex items-center gap-1 animate-pulse">
          Swipe left/right &rarr;
        </span>
      </div>

      <div className="w-full overflow-x-auto scrollbar-mobile -mx-5 px-5 sm:mx-0 sm:px-0">
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 min-w-max py-2 sm:flex-wrap sm:justify-center sm:min-w-0">
          {allCategories.map((category) => {
            const isActive = category.slug === activeCategory;

            return (
              <button
                key={category.slug}
                onClick={() => onCategoryChange(category.slug)}
                className={[
                  'relative font-body text-xs sm:text-sm uppercase tracking-wider',
                  'py-2.5 px-4 sm:px-5 lg:px-6 rounded-full',
                  'transition-all duration-300 cursor-pointer',
                  'whitespace-nowrap min-h-[44px] flex items-center justify-center',
                  isActive
                    ? 'text-bg-primary bg-accent-gold font-semibold shadow-lg shadow-accent-gold/20'
                    : 'text-text-secondary bg-bg-elevated/60 hover:text-text-primary hover:bg-bg-elevated border border-accent-gold-muted/20 hover:border-accent-gold-muted/40',
                ].join(' ')}
              >
                {category.name}

                {/* Active indicator glow */}
                {isActive && (
                  <motion.div
                    layoutId="category-active-pill"
                    className="absolute inset-0 rounded-full bg-accent-gold -z-10"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fading right edge indicating overflow on mobile */}
      <div className="absolute right-0 top-[26px] bottom-0 w-16 bg-gradient-to-l from-bg-primary via-bg-primary/50 to-transparent pointer-events-none sm:hidden" />
    </div>
  );
}
