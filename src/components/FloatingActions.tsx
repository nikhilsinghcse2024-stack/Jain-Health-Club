import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface FloatingActionsProps {
  onOpenTrial: () => void;
}

export function FloatingActions({ onOpenTrial }: FloatingActionsProps) {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.brand.name}, I would like to know more about memberships and a free trial in Kamla Nagar, Agra.`
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp CTA */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Jain Health Club on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 rounded-full bg-[#111827]/95 backdrop-blur-md border border-[#5EEAD4]/45 px-4 py-3 text-sm font-semibold text-[#5EEAD4] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)] hover:border-[#5EEAD4] hover:bg-[#111827] transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Floating WhatsApp Icon + Compact Sticky Bottom CTA Bar */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="md:hidden fixed bottom-16 right-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#111827]/95 backdrop-blur-md border border-[#5EEAD4]/50 text-[#5EEAD4] shadow-lg"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 h-[52px] bg-[#0A0F1E]/95 backdrop-blur-md border-t border-[#1F2A44] px-3 flex items-center gap-2.5">
        <a
          href={`tel:${siteConfig.contact.phoneRaw}`}
          className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#1F2A44] bg-[#111827] text-xs font-semibold text-[#F7F3EE] whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#D4A373]" />
          <span>Call Now</span>
        </a>
        <button
          type="button"
          onClick={onOpenTrial}
          className="flex-[1.3] inline-flex h-10 items-center justify-center rounded-lg bg-rose-gold-gradient text-xs font-semibold text-[#0A0F1E] whitespace-nowrap cursor-pointer"
        >
          Book Free Trial
        </button>
      </div>
    </>
  );
}
