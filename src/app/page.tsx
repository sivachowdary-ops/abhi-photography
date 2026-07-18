import React from 'react';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import PortfolioShowcase from '@/components/sections/PortfolioShowcase';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import PackagesSection from '@/components/sections/PackagesSection';
import ContactSection from '@/components/sections/ContactSection';
import InstagramSection from '@/components/sections/InstagramSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PortfolioShowcase />
      <TestimonialsSection />
      <PackagesSection />
      <ContactSection />
      <InstagramSection />
    </>
  );
}
