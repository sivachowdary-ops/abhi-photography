'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig, whatsappLink } from '@/data/site-config';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { fadeSlideUp, viewportOnce } from '@/lib/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    shootType: 'wedding',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format the WhatsApp message content
    const shootLabel = formData.shootType.charAt(0).toUpperCase() + formData.shootType.slice(1).replace('-', ' ');
    const messageText = `Hi Abhi Photography!

I'd like to enquire about a photoshoot. Here are my details:
• Name: ${formData.name}
• Email: ${formData.email}
• Phone: ${formData.phone}
• Shoot Type: ${shootLabel}
• Message: ${formData.message}

Please get back to me. Thank you!`;

    // Redirect to WhatsApp link
    const link = whatsappLink(messageText);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="section-padding bg-bg-secondary overflow-hidden">
      <div className="container-main">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="GET IN TOUCH"
          heading="Let's Create Something Beautiful"
          subtitle="Get in touch to check our availability, discuss package customization, or ask any questions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          {/* Contact Form */}
          <motion.div
            variants={prefersReducedMotion ? {} : fadeSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7 bg-bg-primary/40 border border-accent-gold-muted/10 rounded-card p-6 md:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-wider text-text-secondary font-body font-medium">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-bg-elevated border border-accent-gold-muted/20 focus:border-accent-gold rounded-card text-text-primary placeholder:text-text-muted py-3 px-4 outline-none transition-colors duration-300"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="phone" className="text-xs uppercase tracking-wider text-text-secondary font-body font-medium">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full bg-bg-elevated border border-accent-gold-muted/20 focus:border-accent-gold rounded-card text-text-primary placeholder:text-text-muted py-3 px-4 outline-none transition-colors duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-wider text-text-secondary font-body font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full bg-bg-elevated border border-accent-gold-muted/20 focus:border-accent-gold rounded-card text-text-primary placeholder:text-text-muted py-3 px-4 outline-none transition-colors duration-300"
                  />
                </div>

                {/* Shoot Type */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="shootType" className="text-xs uppercase tracking-wider text-text-secondary font-body font-medium">
                    Shoot Type *
                  </label>
                  <div className="relative">
                    <select
                      id="shootType"
                      name="shootType"
                      required
                      value={formData.shootType}
                      onChange={handleChange}
                      className="w-full appearance-none bg-bg-elevated border border-accent-gold-muted/20 focus:border-accent-gold rounded-card text-text-primary py-3 px-4 pr-10 outline-none transition-colors duration-300"
                    >
                      <option value="wedding">Wedding Shoot</option>
                      <option value="pre-wedding">Pre-Wedding Shoot</option>
                      <option value="engagement">Engagement Shoot</option>
                      <option value="haldi">Haldi Shoot</option>
                      <option value="kids">Kids Shoot</option>
                      <option value="model-shoots">Model Shoot</option>
                      <option value="other">Other Events</option>
                    </select>
                    {/* Dropdown Arrow */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-accent-gold">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-wider text-text-secondary font-body font-medium">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your event, location, date, and vision..."
                  className="w-full bg-bg-elevated border border-accent-gold-muted/20 focus:border-accent-gold rounded-card text-text-primary placeholder:text-text-muted py-3 px-4 outline-none transition-colors duration-300 resize-none"
                />
              </div>

              <Button
                variant="gold"
                type="submit"
                className="w-full justify-center text-center font-bold tracking-wider py-4"
              >
                Send Message via WhatsApp
              </Button>
            </form>
          </motion.div>

          {/* Contact Details & Map */}
          <motion.div
            variants={prefersReducedMotion ? {} : fadeSlideUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5 space-y-8"
          >
            {/* Info Cards */}
            <div className="space-y-6">
              {/* Phone */}
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-start gap-4 p-4 rounded-card border border-accent-gold-muted/10 bg-bg-primary/20 hover:border-accent-gold/45 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-accent-gold/10 text-accent-gold flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1.07a21.758 21.758 0 01-10.745-10.745A2 2 0 013 12.07V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-text-muted font-body font-medium">Call Us</h4>
                  <p className="font-body text-text-primary text-base font-semibold mt-1">{siteConfig.phone}</p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-4 p-4 rounded-card border border-accent-gold-muted/10 bg-bg-primary/20 hover:border-accent-gold/45 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-accent-gold/10 text-accent-gold flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-text-muted font-body font-medium">Email Us</h4>
                  <p className="font-body text-text-primary text-base font-semibold mt-1 break-all">{siteConfig.email}</p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4 p-4 rounded-card border border-accent-gold-muted/10 bg-bg-primary/20">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-accent-gold/10 text-accent-gold flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-text-muted font-body font-medium">Studio Location</h4>
                  <p className="font-body text-text-primary text-base font-semibold mt-1">{siteConfig.studioAddress}</p>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div className="relative h-60 rounded-card overflow-hidden border border-accent-gold-muted/10 bg-bg-elevated flex flex-col items-center justify-center text-center p-6">
              <svg className="w-12 h-12 text-accent-gold-muted/40 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <h4 className="font-display text-text-primary text-lg font-bold">Interactive Studio Map</h4>
              <p className="font-body text-text-muted text-xs uppercase tracking-widest mt-1">
                {siteConfig.studioHours}
              </p>
              <div className="absolute inset-0 bg-bg-elevated/70 backdrop-blur-[1px] flex items-center justify-center border border-accent-gold-muted/20">
                <span className="font-body text-xs text-text-secondary uppercase tracking-widest bg-bg-primary px-3 py-1.5 rounded-full border border-accent-gold-muted/15">
                  [PLACEHOLDER: Studio Map Embed]
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
