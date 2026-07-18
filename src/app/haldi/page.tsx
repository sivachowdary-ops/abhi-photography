import React from 'react';
import { Metadata } from 'next';
import CategoryPageTemplate from '@/components/category/CategoryPageTemplate';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Haldi Shoots',
  description: 'Vibrant, joyful, and full of color — our haldi ceremony photography preserves every splash of celebration.',
};

export default function HaldiPage() {
  const service = services.find((s) => s.slug === 'haldi')!;

  return (
    <CategoryPageTemplate
      categorySlug="haldi"
      categoryName={service.name}
      categoryDescription={service.description}
      categoryHeroImage={service.heroImage}
      whatsappMessage={service.whatsappMessage}
    />
  );
}
