'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site-config';
import {
  staggerContainer,
  fadeSlideUp,
  viewportOnce,
  reducedMotionFade,
} from '@/lib/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SERVICE_LINKS = [
  { label: 'Engagement', href: '/engagement' },
  { label: 'Haldi', href: '/haldi' },
  { label: 'Kids', href: '/kids' },
  { label: 'Model Shoots', href: '/model-shoots' },
  { label: 'Pre-Wedding', href: '/pre-wedding' },
  { label: 'Wedding', href: '/wedding' },
] as const;

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const variants = prefersReducedMotion ? reducedMotionFade : fadeSlideUp;

  return (
    <footer className="bg-bg-secondary border-t border-accent-gold-muted/30">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="container-main section-padding"
      >
        {/* Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Logo & Tagline */}
          <motion.div variants={variants}>
            <a href="#home" className="flex items-center gap-1 mb-4">
              <span className="font-display italic text-accent-gold text-xl font-semibold">
                Abhi
              </span>
              <span className="font-display text-text-primary text-xl font-light">
                Photography
              </span>
            </a>
            <p className="text-text-secondary text-sm leading-relaxed font-body">
              {siteConfig.tagline}. Premium photography services capturing your
              most treasured moments with cinematic artistry.
            </p>
          </motion.div>

          {/* Column 2: Services */}
          <motion.div variants={variants}>
            <h4 className="font-display text-lg text-text-primary mb-4 font-semibold">
              Services
            </h4>
            <ul className="space-y-2">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-secondary text-sm font-body hover:text-accent-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Contact */}
          <motion.div variants={variants}>
            <h4 className="font-display text-lg text-text-primary mb-4 font-semibold">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:+91${siteConfig.phone}`}
                  className="text-text-secondary text-sm font-body hover:text-accent-gold transition-colors duration-300 flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 text-accent-gold-muted flex-shrink-0"
                  >
                    <path
                      fillRule="evenodd"
                      d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  +91 {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-text-secondary text-sm font-body hover:text-accent-gold transition-colors duration-300 flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 text-accent-gold-muted flex-shrink-0"
                  >
                    <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" />
                    <path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" />
                  </svg>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="text-text-secondary text-sm font-body flex items-start gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 text-accent-gold-muted flex-shrink-0 mt-0.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.274 1.765 11.928 11.928 0 00.757.433l.04.02.01.005.004.002zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {siteConfig.studioAddress}
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Column 4: Follow Us */}
          <motion.div variants={variants}>
            <h4 className="font-display text-lg text-text-primary mb-4 font-semibold">
              Follow Us
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={siteConfig.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary text-sm font-body hover:text-accent-gold transition-colors duration-300 flex items-center gap-2"
                >
                  {/* Instagram Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-accent-gold-muted flex-shrink-0"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  {siteConfig.social.instagram.handle}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary text-sm font-body hover:text-accent-gold transition-colors duration-300 flex items-center gap-2"
                >
                  {/* YouTube Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-accent-gold-muted flex-shrink-0"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  {siteConfig.social.youtube.handle}
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div variants={variants}>
          <div className="border-t border-accent-gold-muted/20 mt-12 pt-8">
            <p className="text-text-muted text-xs font-body text-center">
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
