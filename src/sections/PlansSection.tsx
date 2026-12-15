import React, { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../data/siteConfig';
import type { BillingCycle } from '../types/site';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';

interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
}

const CYCLE_MONTHS: Record<BillingCycle, number> = {
  monthly: 1,
  quarterly: 3,
  halfYearly: 6,
  annual: 12,
};

function formatInr(amount: number | string): string {
  if (typeof amount === 'string') {
    return `₹${amount}`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  const prefersReduced = useReducedMotion();
  const [cycle, setCycle] = useState<BillingCycle>('quarterly');

  return (
    <Section
      id="plans"
      kicker="Memberships"
      title="TRANSPARENT PLANS. BUILT FOR CONSISTENCY."
      subtitle="Choose a training commitment that matches your goals. All plans include full Monday–Saturday access from 6:00 AM to 10:40 PM."
      className="bg-[#111827]/30 border-y border-[#1F2A44]"
    >
      {/* Billing Cycle Segmented Control + Sample Disclaimer */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div
          role="group"
          aria-label="Billing cycle"
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#0A0F1E] border border-[#1F2A44]"
        >
          {siteConfig.plans.cycles.map((item) => {
            const active = cycle === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCycle(item.id)}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-rose-gold-gradient text-[#0A0F1E] font-semibold'
                    : 'text-[#9CA3B5] hover:text-[#F7F3EE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#D4A373]">
          {siteConfig.plans.sampleDisclaimer}
        </p>
      </div>

      {/* 3 Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {siteConfig.plans.tiers.map((tier) => {
          const totalPrice = tier.pricing[cycle];
          const perMonth: number | string =
            typeof totalPrice === 'number'
              ? Math.round(totalPrice / CYCLE_MONTHS[cycle])
              : totalPrice;
          const cycleMeta = siteConfig.plans.cycles.find(
            (c) => c.id === cycle
          );

          return (
            <Card
              key={tier.id}
              highlighted={tier.popular}
              className="p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold uppercase tracking-tight text-[#F7F3EE]">
                    {tier.name}
                  </h3>
                  {tier.popular && (
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0D3B5]">
                      Most Popular
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-sm text-[#9CA3B5]">{tier.tagline}</p>

                {/* Animated Price Display */}
                <div className="mt-6 pb-6 border-b border-[#1F2A44]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${tier.id}-${cycle}`}
                      initial={
                        prefersReduced ? false : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-baseline gap-2"
                    >
                      <span className="font-display text-4xl sm:text-5xl font-bold text-[#F7F3EE] tabular-nums">
                        {formatInr(totalPrice)}
                      </span>
                      <span className="text-xs text-[#9CA3B5]">
                        / {cycleMeta?.label}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                  <p className="mt-1.5 text-xs text-[#D4A373] tabular-nums">
                    Equivalent to {formatInr(perMonth)} / month ·{' '}
                    {cycleMeta?.badge}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#F7F3EE]/90"
                    >
                      <Check className="w-4 h-4 text-[#5EEAD4] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  variant={tier.popular ? 'primary' : 'secondary'}
                  fullWidth
                  onClick={() =>
                    onSelectPlan(`${tier.name} (${cycleMeta?.label})`)
                  }
                >
                  Join Now
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Feature Comparison Table */}
      <div className="mt-12 overflow-x-auto rounded-xl border border-[#1F2A44] bg-[#0A0F1E]/75">
        <table className="w-full min-w-[600px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#1F2A44] text-xs uppercase tracking-[0.14em] text-[#D4A373]">
              <th className="py-4 px-5 font-semibold">Included Benefit</th>
              <th className="py-4 px-5 font-semibold">Essential Floor</th>
              <th className="py-4 px-5 font-semibold">Performance Plus</th>
              <th className="py-4 px-5 font-semibold">Elite Coaching</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1F2A44] text-sm">
            {siteConfig.plans.comparison.map((row) => {
              const renderCell = (val: string | boolean) => {
                if (val === true) {
                  return (
                    <Check
                      className="w-4 h-4 text-[#5EEAD4]"
                      aria-label="Included"
                    />
                  );
                }
                if (val === false) {
                  return (
                    <Minus
                      className="w-4 h-4 text-[#9CA3B5]/40"
                      aria-label="Not included"
                    />
                  );
                }
                return (
                  <span className="text-xs font-medium text-[#F0D3B5] tabular-nums">
                    {val}
                  </span>
                );
              };

              return (
                <tr
                  key={row.feature}
                  className="hover:bg-[#111827]/50 transition-colors"
                >
                  <td className="py-3.5 px-5 text-[#F7F3EE]">{row.feature}</td>
                  <td className="py-3.5 px-5">{renderCell(row.essential)}</td>
                  <td className="py-3.5 px-5">{renderCell(row.performance)}</td>
                  <td className="py-3.5 px-5">{renderCell(row.elite)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
