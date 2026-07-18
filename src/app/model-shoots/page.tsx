import React from 'react';
import { Metadata } from 'next';
import CategoryPageTemplate from '@/components/category/CategoryPageTemplate';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Model Shoots',
  description: 'Professional model photography with cinematic lighting and editorial styling by Abhi Photography.',
};

export default function ModelShootsPage() {
  const service = services.find((s) => s.slug === 'model-shoots')!;

  return (
    <CategoryPageTemplate
      categorySlug="model-shoots"
      categoryName={service.name}
      categoryDescription={service.description}
      categoryHeroImage={service.heroImage}
      whatsappMessage={service.whatsappMessage}
    />
  );
}
