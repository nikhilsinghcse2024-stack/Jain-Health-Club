import React from 'react';
import {
  Activity,
  Car,
  Droplets,
  Dumbbell,
  Lock,
  Music,
  Sparkles,
  Weight,
  Wifi,
  Wind,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { FacilityItem } from '../types/site';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';

const FACILITY_ICONS: Record<FacilityItem['icon'], React.ElementType> = {
  dumbbell: Dumbbell,
  weight: Weight,
  activity: Activity,
  lock: Lock,
  sparkles: Sparkles,
  droplets: Droplets,
  wind: Wind,
  car: Car,
  music: Music,
  wifi: Wifi,
};

export function FacilitiesSection() {
  const activeFacilities = siteConfig.facilities.filter((f) => f.enabled);

  return (
    <Section
      id="facilities"
      kicker="Club Amenities"
      title="EVERY DETAIL MAINTAINED"
      subtitle="Clean floors, calibrated iron, cool air, and practical conveniences—toggle any facility on or off directly from siteConfig.ts."
      className="bg-[#111827]/35 border-y border-[#1F2A44]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {activeFacilities.map((facility) => {
          const Icon = FACILITY_ICONS[facility.icon];
          return (
            <Card key={facility.id} className="p-5 flex flex-col gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A0F1E] border border-[#1F2A44] text-[#D4A373]">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F7F3EE]">
                  {facility.name}
                </h3>
                <p className="mt-1 text-xs text-[#9CA3B5] leading-relaxed">
                  {facility.detail}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
