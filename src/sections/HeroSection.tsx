import React from 'react';
import { ArrowDown, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../data/siteConfig';
import { useCountUp } from '../hooks/useCountUp';
import { useIstStatus } from '../hooks/useIstStatus';
import type { StatMetric } from '../types/site';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';

interface HeroSectionProps {
  onOpenTrial: () => void;
}

function HeroStatCard({ stat }: { stat: StatMetric }) {
  const { ref, value } = useCountUp(stat.value, stat.decimals ?? 0);

  return (
    <div
      ref={ref}
      className="rounded-xl bg-[#111827]/75 backdrop-blur-md border border-[#1F2A44] px-4 py-3.5"
    >
      <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F3EE] tabular-nums tracking-tight">
        {stat.decimals ? value.toFixed(stat.decimals) : value}
        <span className="text-[#D4A373]">{stat.suffix}</span>
      </p>
      <p className="mt-0.5 text-xs text-[#9CA3B5]">{stat.label}</p>
    </div>
  );
}

export function HeroSection({ onOpenTrial }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const status = useIstStatus();

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Photo + Cinematic Scrim */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          loading="eager"
          width={1920}
          height={1080}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0F1E]/95 via-[#0A0F1E]/80 to-[#0A0F1E]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] via-transparent to-[#0A0F1E]/60"
        />
        <div aria-hidden="true" className="absolute inset-0 film-grain opacity-40" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl my-auto py-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Live Open/Closed IST Status Indicator */}
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-lg border border-[#1F2A44] bg-[#111827]/85 backdrop-blur-md px-3.5 py-2 mb-6">
            <Clock
              className={`w-4 h-4 shrink-0 ${
                status.isOpen
                  ? status.isClosingSoon
                    ? 'text-[#F0D3B5]'
                    : 'text-[#5EEAD4]'
                  : 'text-[#9CA3B5]'
              }`}
              aria-hidden="true"
            />
            <span
              className={`text-xs font-semibold tabular-nums ${
                status.isOpen
                  ? status.isClosingSoon
                    ? 'text-[#F0D3B5]'
                    : 'text-[#5EEAD4]'
                  : 'text-[#F7F3EE]'
              }`}
            >
              {status.headline}
            </span>
            <span aria-hidden="true" className="text-[#9CA3B5]/50 text-xs">
              ·
            </span>
            <span className="text-xs text-[#9CA3B5] tabular-nums">
              Mon–Sat 6:00 AM – 10:40 PM IST
            </span>
          </div>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#D4A373] mb-3">
            {siteConfig.hero.eyebrow}
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-[#F7F3EE] leading-[0.98]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#9CA3B5] leading-relaxed max-w-xl">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button variant="primary" size="lg" onClick={onOpenTrial}>
              <Sparkles className="w-4 h-4" />
              {siteConfig.hero.primaryCta}
            </Button>
            <Button variant="secondary" size="lg" href="#plans">
              {siteConfig.hero.secondaryCta}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Full-Width 4-Column KPI Strip Below Hero Copy */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl">
          {siteConfig.hero.stats.map((stat) => (
            <HeroStatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-6xl flex items-center justify-between pt-4 border-t border-[#1F2A44]/70">
        <span className="text-xs text-[#9CA3B5]">
          {siteConfig.brand.hindiTouch} · Best gym in Kamla Nagar, Agra
        </span>
        <a
          href="#trust-bar"
          aria-label="Scroll down to club highlights"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4A373] hover:text-[#F0D3B5] transition-colors"
        >
          <span>Explore club</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
