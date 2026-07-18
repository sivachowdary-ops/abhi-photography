import React from 'react';
import { Metadata } from 'next';
import CategoryPageTemplate from '@/components/category/CategoryPageTemplate';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Kids Shoots',
  description: 'Precious moments of childhood captured with warmth and creativity by Abhi Photography.',
};

export default function KidsPage() {
  const service = services.find((s) => s.slug === 'kids')!;

  return (
    <CategoryPageTemplate
      categorySlug="kids"
      categoryName={service.name}
      categoryDescription={service.description}
      categoryHeroImage={service.heroImage}
      whatsappMessage={service.whatsappMessage}
    />
  );
}
