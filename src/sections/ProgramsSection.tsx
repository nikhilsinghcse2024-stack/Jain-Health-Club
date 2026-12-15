import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';

interface ProgramsSectionProps {
  onSelectProgram: (programTitle: string) => void;
}

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  return (
    <Section
      id="programs"
      kicker="Training Tracks"
      title="PROGRAMS BUILT FOR REAL PROGRESS"
      subtitle="Whether you are stepping onto a gym floor for the first time or pushing heavier barbell blocks in Agra, every program starts with structure."
      className="bg-[#0A0F1E]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {siteConfig.programs.map((program) => (
          <Card
            key={program.id}
            highlighted={program.featured}
            className={`p-5 sm:p-6 flex flex-col justify-between ${
              program.featured ? 'md:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3 text-xs text-[#9CA3B5]">
                <span className="font-display text-base font-semibold text-[#D4A373] tabular-nums">
                  {program.number}.
                </span>
                <span>{program.focus}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold uppercase tracking-tight text-[#F7F3EE]">
                {program.title}
              </h3>

              <p className="mt-2.5 text-sm text-[#9CA3B5] leading-relaxed">
                {program.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#1F2A44] flex items-center justify-between gap-3">
              <span className="text-xs text-[#9CA3B5] tabular-nums">
                {program.duration} · {program.level}
              </span>
              <button
                type="button"
                onClick={() => onSelectProgram(program.title)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F0D3B5] hover:text-[#D4A373] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Try this</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
