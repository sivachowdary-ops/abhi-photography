import React from 'react';
import { Metadata } from 'next';
import CategoryPageTemplate from '@/components/category/CategoryPageTemplate';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Engagement Shoots',
  description: 'Celebrate your love story with elegant engagement shoot photography by Abhi Photography.',
};

export default function EngagementPage() {
  const service = services.find((s) => s.slug === 'engagement')!;

  return (
    <CategoryPageTemplate
      categorySlug="engagement"
      categoryName={service.name}
      categoryDescription={service.description}
      categoryHeroImage={service.heroImage}
      whatsappMessage={service.whatsappMessage}
    />
  );
}
