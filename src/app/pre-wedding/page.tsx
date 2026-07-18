import React from 'react';
import { Metadata } from 'next';
import CategoryPageTemplate from '@/components/category/CategoryPageTemplate';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Pre-Wedding Shoots',
  description: 'Romantic and cinematic pre-wedding couple photography by Abhi Photography.',
};

export default function PreWeddingPage() {
  const service = services.find((s) => s.slug === 'pre-wedding')!;

  return (
    <CategoryPageTemplate
      categorySlug="pre-wedding"
      categoryName={service.name}
      categoryDescription={service.description}
      categoryHeroImage={service.heroImage}
      whatsappMessage={service.whatsappMessage}
    />
  );
}
