import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { SafeImage } from '../components/ui/SafeImage';
import { Section } from '../components/ui/Section';

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <Section
      id="about"
      kicker={about.kicker}
      title={about.title}
      subtitle={about.lead}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Story & Three Pillars */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <p className="text-sm sm:text-base text-[#9CA3B5] leading-relaxed">
            {about.story}
          </p>

          <div className="divide-y divide-[#1F2A44] border-y border-[#1F2A44]">
            {about.pillars.map((pillar) => (
              <div key={pillar.number} className="py-5 flex gap-4">
                <span className="font-display text-xl font-semibold text-[#D4A373] tabular-nums shrink-0">
                  {pillar.number}.
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#F7F3EE]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#9CA3B5] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Balanced Image Collage */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          {about.collageImages.map((img) => (
            <figure
              key={img.label}
              className="group relative overflow-hidden rounded-xl border border-[#1F2A44] bg-[#111827] min-h-[260px] lg:h-full"
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                width={800}
                height={600}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/90 via-transparent to-transparent"
              />
              <figcaption className="absolute bottom-3.5 left-4 right-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#F0D3B5]">
                {img.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
