import React from 'react';
import { Instagram } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Card } from '../components/ui/Card';
import { SafeImage } from '../components/ui/SafeImage';
import { Section } from '../components/ui/Section';

export function TrainersSection() {
  return (
    <Section
      id="trainers"
      kicker="Coaching Team"
      title="TRAIN WITH GUIDANCE THAT STICKS"
      subtitle="Certified floor leadership focused on clean biomechanics, injury prevention, and measurable weekly progression. Replace sample profiles in siteConfig.ts."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {siteConfig.trainers.map((trainer) => (
          <Card key={trainer.id} className="overflow-hidden flex flex-col">
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#0A0F1E]">
              <SafeImage
                src={trainer.image}
                alt={`${trainer.name} — ${trainer.role} at Jain Health Club Agra`}
                width={600}
                height={800}
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#D4A373]">
                  {trainer.role} · {trainer.experience}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold uppercase tracking-tight text-[#F7F3EE]">
                  {trainer.name}
                </h3>
                <p className="mt-2 text-sm text-[#9CA3B5]">
                  {trainer.specialization}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#1F2A44] flex items-center justify-between gap-2 text-xs text-[#9CA3B5]">
                <span>{trainer.certifications.join(' · ')}</span>
                <span className="inline-flex items-center gap-1 text-[#F0D3B5] shrink-0">
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{trainer.instagram}</span>
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
