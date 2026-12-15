import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../data/siteConfig';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { Button } from './ui/Button';
import { JhcLogo } from './ui/JhcLogo';

interface NavbarProps {
  onOpenTrial: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'plans', label: 'Plans' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'transformations', label: 'Results' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onOpenTrial }: NavbarProps) {
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeId = useScrollSpy(
    NAV_LINKS.map((l) => l.id),
    120
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-lg focus:bg-[#D4A373] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A0F1E]"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[#0A0F1E]/90 backdrop-blur-md border-b border-[#1F2A44]'
            : 'bg-gradient-to-b from-[#0A0F1E]/85 via-[#0A0F1E]/40 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Logo */}
          <a
            href="#hero"
            aria-label="Jain Health Club home"
            className="whitespace-nowrap shrink-0"
          >
            <JhcLogo size="sm" showWordmark />
          </a>

          {/* Zone 2: Concise single-line navigation links with scroll-spy */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1 text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#F0D3B5]'
                      : 'text-[#9CA3B5] hover:text-[#F7F3EE]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 inset-x-0 h-[1.5px] bg-rose-gold-gradient rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2A44] bg-[#111827]/80 text-[#F0D3B5] hover:border-[#D4A373]/60 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>

            <Button
              variant="primary"
              size="sm"
              onClick={onOpenTrial}
              className="hidden sm:inline-flex"
            >
              Free Trial
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2A44] bg-[#111827]/80 text-[#F7F3EE] hover:border-[#D4A373]/60 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#050811]/80 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.aside
              initial={prefersReduced ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
              className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-[#111827] border-l border-[#1F2A44] p-6 flex flex-col justify-between z-10"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#1F2A44]">
                  <JhcLogo size="sm" showWordmark />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2A44] text-[#9CA3B5] hover:text-[#F7F3EE] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeId === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#D4A373]/15 text-[#F0D3B5]'
                            : 'text-[#9CA3B5] hover:bg-[#0A0F1E]/60 hover:text-[#F7F3EE]'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-[#1F2A44] space-y-3">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTrial();
                  }}
                >
                  Book Free Trial
                </Button>
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center justify-center gap-2 text-xs text-[#9CA3B5] hover:text-[#F0D3B5] py-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span className="tabular-nums">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
