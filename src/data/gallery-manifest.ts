export interface GalleryImage {
  src: string;
  alt: string;
  category: 'engagement' | 'haldi' | 'kids' | 'model-shoots' | 'pre-wedding' | 'wedding';
  aspect: 'portrait' | 'square' | 'landscape';
  featured?: boolean;
}

export const galleryImages: GalleryImage[] = [
  // ── Engagement ───────────────────────────────────────────────────────────
  {
    src: '/images/engagement/engagement-01.webp',
    alt: 'Couple exchanging rings during traditional engagement ceremony',
    category: 'engagement',
    aspect: 'portrait',
    featured: true,
  },
  {
    src: '/images/engagement/engagement-02.webp',
    alt: 'Bride and groom smiling together during ring exchange ritual',
    category: 'engagement',
    aspect: 'portrait',
  },
  {
    src: '/images/engagement/engagement-03.webp',
    alt: 'Intimate moment between couple under engagement floral decor',
    category: 'engagement',
    aspect: 'landscape',
  },
  {
    src: '/images/engagement/engagement-04.webp',
    alt: 'Joyful couple posing with family during engagement celebration',
    category: 'engagement',
    aspect: 'portrait',
  },
  {
    src: '/images/engagement/engagement-05.webp',
    alt: 'Close-up of hands with engagement rings and floral garlands',
    category: 'engagement',
    aspect: 'portrait',
  },
  {
    src: '/images/engagement/engagement-06.webp',
    alt: 'Elegantly dressed couple sharing a candid laugh at engagement',
    category: 'engagement',
    aspect: 'portrait',
  },
  {
    src: '/images/engagement/engagement-07.webp',
    alt: 'Cinematic wide shot of engagement ceremony venue and couple',
    category: 'engagement',
    aspect: 'portrait',
  },
  {
    src: '/images/engagement/engagement-08.webp',
    alt: 'Couple framed by warm golden light at evening engagement party',
    category: 'engagement',
    aspect: 'portrait',
  },

  // ── Haldi ────────────────────────────────────────────────────────────────
  {
    src: '/images/haldi/haldi-01.webp',
    alt: 'Colorful haldi ceremony celebration with family and friends',
    category: 'haldi',
    aspect: 'portrait',
    featured: true,
  },
  {
    src: '/images/haldi/haldi-02.webp',
    alt: 'Bride laughing as turmeric paste is applied during haldi ritual',
    category: 'haldi',
    aspect: 'portrait',
  },
  {
    src: '/images/haldi/haldi-03.webp',
    alt: 'Vibrant haldi ceremony with marigold flowers and yellow decor',
    category: 'haldi',
    aspect: 'portrait',
  },
  {
    src: '/images/haldi/haldi-04.webp',
    alt: 'Family members joyfully participating in traditional haldi function',
    category: 'haldi',
    aspect: 'portrait',
  },

  // ── Kids ─────────────────────────────────────────────────────────────────
  {
    src: '/images/kids/kids-01.webp',
    alt: 'Child portrait in professional studio setting with soft lighting',
    category: 'kids',
    aspect: 'portrait',
    featured: true,
  },
  {
    src: '/images/kids/kids-02.webp',
    alt: 'Playful toddler captured mid-laugh in candid studio moment',
    category: 'kids',
    aspect: 'portrait',
  },
  {
    src: '/images/kids/kids-03.webp',
    alt: 'Young child posing with adorable expression in themed studio setup',
    category: 'kids',
    aspect: 'portrait',
  },
  {
    src: '/images/kids/kids-04.webp',
    alt: 'Baby milestone portrait with creative props and warm tones',
    category: 'kids',
    aspect: 'portrait',
  },
  {
    src: '/images/kids/kids-05.webp',
    alt: 'Siblings sharing a tender moment in professional family portrait',
    category: 'kids',
    aspect: 'portrait',
  },
  {
    src: '/images/kids/kids-06.webp',
    alt: 'Cheerful kid portrait with vibrant colors and natural smile',
    category: 'kids',
    aspect: 'portrait',
  },

  // ── Model Shoots ─────────────────────────────────────────────────────────
  {
    src: '/images/model-shoots/model-01.webp',
    alt: 'Alekhya Harika in Indian traditional red saree posing elegantly',
    category: 'model-shoots',
    aspect: 'portrait',
    featured: true,
  },
  {
    src: '/images/model-shoots/model-02.webp',
    alt: 'Bindu Madhavi posing in a beautiful green saree and blue blouse',
    category: 'model-shoots',
    aspect: 'portrait',
  },
  {
    src: '/images/model-shoots/model-03.webp',
    alt: 'Kolkata TV actress Ankita Mallick in traditional blue saree',
    category: 'model-shoots',
    aspect: 'portrait',
  },
  {
    src: '/images/model-shoots/model-04.webp',
    alt: 'Vaishnavi Chaitanya modeling shoot portrait',
    category: 'model-shoots',
    aspect: 'portrait',
  },
  {
    src: '/images/model-shoots/model-05.webp',
    alt: 'Cinematic studio model portrait in elegant attire',
    category: 'model-shoots',
    aspect: 'portrait',
  },
  {
    src: '/images/model-shoots/model-06.webp',
    alt: 'Professional fashion model posing in saree',
    category: 'model-shoots',
    aspect: 'portrait',
  },

  // ── Pre-Wedding ──────────────────────────────────────────────────────────
  {
    src: '/images/pre-wedding/pre-wedding-01.webp',
    alt: 'Romantic pre-wedding couple shoot at scenic outdoor location',
    category: 'pre-wedding',
    aspect: 'portrait',
    featured: true,
  },
  {
    src: '/images/pre-wedding/pre-wedding-02.webp',
    alt: 'Couple walking hand in hand during golden hour pre-wedding session',
    category: 'pre-wedding',
    aspect: 'portrait',
  },
  {
    src: '/images/pre-wedding/pre-wedding-03.webp',
    alt: 'Dramatic silhouette of couple against sunset sky in pre-wedding shoot',
    category: 'pre-wedding',
    aspect: 'portrait',
  },
  {
    src: '/images/pre-wedding/pre-wedding-04.webp',
    alt: 'Playful couple sharing a candid moment in lush green setting',
    category: 'pre-wedding',
    aspect: 'portrait',
  },
  {
    src: '/images/pre-wedding/pre-wedding-05.webp',
    alt: 'Cinematic wide-angle pre-wedding portrait with architectural backdrop',
    category: 'pre-wedding',
    aspect: 'portrait',
  },

  // ── Wedding ──────────────────────────────────────────────────────────────
  {
    src: '/images/wedding/wedding-01.webp',
    alt: 'Traditional Indian wedding ceremony with sacred fire rituals',
    category: 'wedding',
    aspect: 'portrait',
    featured: true,
  },
  {
    src: '/images/wedding/wedding-02.webp',
    alt: 'Bride in stunning red lehenga during grand wedding procession',
    category: 'wedding',
    aspect: 'portrait',
  },
  {
    src: '/images/wedding/wedding-03.webp',
    alt: 'Emotional moment between bride and family during wedding vidaai',
    category: 'wedding',
    aspect: 'landscape',
  },
  {
    src: '/images/wedding/wedding-04.webp',
    alt: 'Groom on decorated horse during baraat wedding celebration',
    category: 'wedding',
    aspect: 'portrait',
  },
  {
    src: '/images/wedding/wedding-05.webp',
    alt: 'Newly married couple posing under ornate wedding mandap',
    category: 'wedding',
    aspect: 'portrait',
  },
];

export const heroImage = {
  src: '/images/hero/hero-main.webp',
  alt: 'Cinematic wedding photography by Abhi — capturing timeless moments',
};

// Helper to filter by category
export function getImagesByCategory(category: GalleryImage['category']): GalleryImage[] {
  return galleryImages.filter((img) => img.category === category);
}

// Helper to get featured images
export function getFeaturedImages(): GalleryImage[] {
  return galleryImages.filter((img) => img.featured);
}

// All category labels for navigation
export const categoryLabels: Record<GalleryImage['category'], string> = {
  engagement: 'Engagement',
  haldi: 'Haldi',
  kids: 'Kids',
  'model-shoots': 'Model Shoots',
  'pre-wedding': 'Pre-Wedding',
  wedding: 'Wedding',
};
