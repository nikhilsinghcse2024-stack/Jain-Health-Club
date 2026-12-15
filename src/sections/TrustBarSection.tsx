import React from 'react';
import { Award, CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const ICONS = [Award, ShieldCheck, CheckCircle2];

export function TrustBarSection() {
  return (
    <section
      id="trust-bar"
      aria-label="Club trust highlights"
      className="bg-[#111827]/70 border-y border-[#1F2A44] py-6 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
        {/* Google Rating */}
        <a
          href={siteConfig.contact.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3.5 group"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4A373]/12 border border-[#D4A373]/35 text-[#F0D3B5] shrink-0">
            <Star className="w-5 h-5 fill-[#D4A373] text-[#D4A373]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-xl font-semibold text-[#F7F3EE] tabular-nums">
                {siteConfig.trustBar.googleRating}
              </span>
              <span className="text-xs text-[#D4A373]" aria-hidden="true">
                ★★★★★
              </span>
            </div>
            <p className="text-xs text-[#9CA3B5] group-hover:text-[#F0D3B5] transition-colors">
              {siteConfig.trustBar.reviewCount}
            </p>
          </div>
        </a>

        {/* Three Key Pillars */}
        {siteConfig.trustBar.highlights.map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div key={item.title} className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A0F1E] border border-[#1F2A44] text-[#D4A373] shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F7F3EE]">
                  {item.title}
                </p>
                <p className="text-xs text-[#9CA3B5]">{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
