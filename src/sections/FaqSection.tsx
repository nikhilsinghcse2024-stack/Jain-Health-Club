import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Section } from '../components/ui/Section';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0]?.id ?? null);

  return (
    <Section
      id="faq"
      kicker="Common Questions"
      title="EVERYTHING BEFORE DAY ONE"
      subtitle="Clear answers on timings, Sunday closure, trial workouts, payment methods, and parking in Kamla Nagar."
      className="bg-[#111827]/30 border-y border-[#1F2A44]"
    >
      <div className="max-w-3xl divide-y divide-[#1F2A44] rounded-xl border border-[#1F2A44] bg-[#0A0F1E]/80 px-5 sm:px-7">
        {siteConfig.faqs.map((faq) => {
          const isOpen = openId === faq.id;
          const panelId = `${faq.id}-panel`;
          const buttonId = `${faq.id}-button`;

          return (
            <div key={faq.id} className="py-1">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#F7F3EE] group-hover:text-[#F0D3B5] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#D4A373] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="pb-5 text-sm text-[#9CA3B5] leading-relaxed"
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
