import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { TransformationEntry } from '../types/site';
import { Card } from '../components/ui/Card';
import { SafeImage } from '../components/ui/SafeImage';
import { Section } from '../components/ui/Section';

/*
 * IMPORTANT MEMBER PRIVACY NOTE:
 * Use real member before/after photographs ONLY with explicit written member consent.
 * Replace the sample entries in siteConfig.ts -> transformations once consented photos are ready.
 */

function BeforeAfterSlider({ entry }: { entry: TransformationEntry }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(6, Math.min(94, Math.round(raw))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(6, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(94, p + 4));
    }
  };

  return (
    <Card className="overflow-hidden flex flex-col">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Before and after comparison for ${entry.memberName}`}
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={position}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full overflow-hidden select-none touch-none cursor-ew-resize bg-[#0A0F1E]"
      >
        {/* AFTER layer (Base) */}
        <div className="absolute inset-0">
          <SafeImage
            src={entry.afterImage}
            alt={entry.afterCaption}
            width={800}
            height={600}
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/90 via-transparent to-[#0A0F1E]/35"
          />
          <div className="absolute bottom-3 right-3 text-right">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5EEAD4]">
              After · {entry.duration}
            </p>
            <p className="text-xs font-semibold text-[#F7F3EE] tabular-nums">
              {entry.afterMetric}
            </p>
          </div>
        </div>

        {/* BEFORE layer (Clipped by slider position) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={entry.beforeImage}
            alt={entry.beforeCaption}
            width={800}
            height={600}
            className="h-full w-full object-cover object-top grayscale contrast-90 brightness-75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/90 via-[#0A0F1E]/20 to-[#0A0F1E]/45"
          />
          <div className="absolute bottom-3 left-3 text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9CA3B5]">
              Before · Day 1
            </p>
            <p className="text-xs font-semibold text-[#F7F3EE] tabular-nums">
              {entry.beforeMetric}
            </p>
          </div>
        </div>

        {/* Divider Line & Drag Handle */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 bg-[#F0D3B5] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0F1E] border border-[#D4A373] text-[#F0D3B5] shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-[#D4A373]">
            {entry.program} · {entry.duration}
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold uppercase tracking-tight text-[#F7F3EE]">
            {entry.memberName}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-[#9CA3B5] leading-relaxed">
            {entry.summary}
          </p>
        </div>

        <p className="mt-4 pt-3 border-t border-[#1F2A44] text-[11px] text-[#9CA3B5]/80">
          Drag slider to compare · SAMPLE entry (publish real photos only with consent)
        </p>
      </div>
    </Card>
  );
}

export function TransformationsSection() {
  return (
    <Section
      id="transformations"
      kicker="Member Milestones"
      title="CONSISTENT WORK. MEASURABLE CHANGE."
      subtitle="Drag the comparison handle on any card to inspect baseline vs milestone progress. Sample data shown until consented member stories are added."
      className="bg-[#111827]/35 border-y border-[#1F2A44]"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {siteConfig.transformations.map((entry) => (
          <BeforeAfterSlider key={entry.id} entry={entry} />
        ))}
      </div>
    </Section>
  );
}
