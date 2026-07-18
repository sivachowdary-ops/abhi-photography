import React from 'react';
import { Metadata } from 'next';
import CategoryPageTemplate from '@/components/category/CategoryPageTemplate';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Wedding Shoots',
  description: 'Timeless, emotional, and cinematic Indian wedding photography by Abhi Photography.',
};

export default function WeddingPage() {
  const service = services.find((s) => s.slug === 'wedding')!;

  return (
    <CategoryPageTemplate
      categorySlug="wedding"
      categoryName={service.name}
      categoryDescription={service.description}
      categoryHeroImage={service.heroImage}
      whatsappMessage={service.whatsappMessage}
    />
  );
}
