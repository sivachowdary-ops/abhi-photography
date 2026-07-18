'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  staggerContainerFast,
  fadeSlideUp,
  easeOutExpo,
} from '@/lib/animations';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Contact', href: '#contact' },
] as const;

const SCROLL_THRESHOLD = 80;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    // Check initial position
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setIsMobileMenuOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <>
      <nav
        className={[
          'fixed top-0 left-0 right-0 z-40',
          'transition-all duration-300 ease-out-expo',
          isScrolled
            ? 'bg-bg-secondary/90 backdrop-blur-lg shadow-lg shadow-black/20'
            : 'bg-transparent',
        ].join(' ')}
      >
        <div className="container-main flex items-center justify-between h-16 lg:h-20">
          {/* Logotype */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-1 select-none"
          >
            <span className="font-display italic text-accent-gold text-xl lg:text-2xl font-semibold">
              Abhi
            </span>
            <span className="font-display text-text-primary text-xl lg:text-2xl font-light">
              Photography
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative font-body text-sm uppercase tracking-wider text-text-secondary hover:text-text-primary transition-colors duration-300 py-2 group"
                initial="rest"
                whileHover="hover"
                animate="rest"
              >
                {link.label}
                {/* Animated underline — center-out */}
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent-gold origin-center scale-x-0 transition-transform duration-300 ease-out-expo group-hover:scale-x-100" />
              </motion.a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-[5px] cursor-pointer z-50"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={[
                'block w-6 h-[2px] bg-text-primary transition-all duration-300 ease-out-expo origin-center',
                isMobileMenuOpen
                  ? 'rotate-45 translate-y-[7px]'
                  : '',
              ].join(' ')}
            />
            <span
              className={[
                'block w-6 h-[2px] bg-text-primary transition-all duration-300 ease-out-expo',
                isMobileMenuOpen ? 'opacity-0 scale-x-0' : '',
              ].join(' ')}
            />
            <span
              className={[
                'block w-6 h-[2px] bg-text-primary transition-all duration-300 ease-out-expo origin-center',
                isMobileMenuOpen
                  ? '-rotate-45 -translate-y-[7px]'
                  : '',
              ].join(' ')}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
            className="fixed inset-0 z-30 bg-bg-primary/95 backdrop-blur-lg lg:hidden"
          >
            <motion.div
              variants={staggerContainerFast}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="flex flex-col items-center justify-center h-full gap-8"
            >
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  variants={fadeSlideUp}
                  className="font-display text-3xl text-text-primary hover:text-accent-gold transition-colors duration-300"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
