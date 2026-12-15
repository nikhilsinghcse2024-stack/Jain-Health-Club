import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';

export function TipsSection() {
  return (
    <Section
      id="tips"
      kicker="Coach Notes"
      title="TRAINING & NUTRITION PRINCIPLES"
      subtitle="Three straightforward habits our coaches reinforce across every transformation cohort in Agra."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {siteConfig.tips.map((tip) => (
          <Card key={tip.id} className="p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#D4A373]">
                {tip.category} · {tip.readTime}
              </p>
              <h3 className="mt-2.5 font-display text-2xl font-semibold uppercase tracking-tight text-[#F7F3EE]">
                {tip.title}
              </h3>
              <p className="mt-3 text-sm text-[#9CA3B5] leading-relaxed">
                {tip.summary}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
