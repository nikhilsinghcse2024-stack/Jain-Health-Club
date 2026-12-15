import React from 'react';
import { ArrowUp, Instagram, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { JhcLogo } from '../components/ui/JhcLogo';

const QUICK_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#programs', label: 'Programs' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#timetable', label: 'Timetable' },
  { href: '#plans', label: 'Plans' },
  { href: '#trainers', label: 'Trainers' },
  { href: '#tools', label: 'BMI & Macros' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070B16] border-t border-[#1F2A44] pt-14 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#1F2A44]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <JhcLogo size="md" showWordmark />
            <p className="text-sm text-[#9CA3B5] leading-relaxed max-w-sm">
              A trusted fitness and strength club in Kamla Nagar, Agra—built
              around commercial equipment, attentive coaching, and a clean,
              focused training floor.
            </p>
            <div className="flex items-center gap-3 text-xs text-[#9CA3B5]">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#F0D3B5] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D4A373]" />
                <span>
                  {siteConfig.contact.instagramHandle}
                  {siteConfig.contact.instagramIsPlaceholder ? ' (SAMPLE)' : ''}
                </span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#D4A373] mb-3">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-[#9CA3B5]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F0D3B5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Hours */}
          <div className="md:col-span-4 space-y-3 text-xs text-[#9CA3B5]">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#D4A373]">
              Club Address & Timings
            </h3>
            <p className="flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
              <span className="text-[#F7F3EE]/90">
                {siteConfig.contact.fullDisplayAddress}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D4A373] shrink-0" />
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="tabular-nums text-[#F7F3EE] hover:text-[#F0D3B5]"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </p>
            <p className="pt-1 tabular-nums text-[#F7F3EE]/90">
              Mon – Sat: 6:00 AM – 10:40 PM IST · Sunday: Closed
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3B5]">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name}, Kamla Nagar,
            Agra. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4A373] hover:text-[#F0D3B5] transition-colors cursor-pointer min-h-[40px] px-3"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
