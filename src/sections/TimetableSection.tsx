import React, { useState } from 'react';
import { CalendarOff, Clock, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useIstStatus } from '../hooks/useIstStatus';
import type { DayKey, TimetableCategory } from '../types/site';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';

const CATEGORIES: TimetableCategory[] = [
  'All',
  'Strength',
  'Fat Loss',
  'Conditioning',
  'Functional',
  'Onboarding',
];

export function TimetableSection() {
  const istStatus = useIstStatus();
  const [selectedDay, setSelectedDay] = useState<DayKey>(
    istStatus.currentDay.day
  );
  const [categoryFilter, setCategoryFilter] =
    useState<TimetableCategory>('All');

  const dayMeta =
    siteConfig.openingHours.find((d) => d.day === selectedDay) ??
    siteConfig.openingHours[0];
  const daySessions = siteConfig.timetable.schedule[selectedDay] ?? [];
  const filteredSessions =
    categoryFilter === 'All'
      ? daySessions
      : daySessions.filter((s) => s.category === categoryFilter);

  return (
    <Section
      id="timetable"
      kicker="Weekly Rhythm"
      title="FLOOR SCHEDULE & COACHED BLOCKS"
      subtitle={siteConfig.timetable.note}
    >
      {/* Day Tabs */}
      <div
        role="tablist"
        aria-label="Days of the week"
        className="flex flex-wrap gap-2 pb-4 border-b border-[#1F2A44]"
      >
        {siteConfig.openingHours.map((day) => {
          const isSelected = selectedDay === day.day;
          const isToday = istStatus.currentDay.day === day.day;
          return (
            <button
              key={day.day}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedDay(day.day)}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                isSelected
                  ? 'bg-rose-gold-gradient text-[#0A0F1E] border-transparent font-semibold'
                  : 'bg-[#111827] text-[#9CA3B5] border-[#1F2A44] hover:border-[#D4A373]/50 hover:text-[#F7F3EE]'
              }`}
            >
              <span>{day.shortLabel}</span>
              {isToday && (
                <span className="ml-1.5 text-[11px] opacity-85">· Today</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Program Category Filter */}
      {!dayMeta.closed && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4A373]/20 text-[#F0D3B5] border border-[#D4A373]/50'
                      : 'bg-[#111827]/70 text-[#9CA3B5] border border-[#1F2A44] hover:text-[#F7F3EE]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#9CA3B5] tabular-nums">
            {dayMeta.label} Open Floor: {dayMeta.display} IST
          </p>
        </div>
      )}

      {/* Sunday Closed View OR Sessions Grid */}
      <div className="mt-6">
        {dayMeta.closed ? (
          <Card interactive={false} className="p-8 sm:p-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4A373]/12 border border-[#D4A373]/30 text-[#D4A373]">
              <CalendarOff className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#F7F3EE]">
              Closed – see you Monday at 6 AM
            </h3>
            <p className="mt-2 text-sm text-[#9CA3B5] max-w-md mx-auto">
              Every Sunday is reserved for deep sanitisation, machine
              calibration, and active recovery. Our doors reopen Monday sharp at
              6:00 AM IST.
            </p>
            <div className="mt-5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedDay('monday')}
              >
                View Monday Schedule
              </Button>
            </div>
          </Card>
        ) : filteredSessions.length === 0 ? (
          <Card interactive={false} className="p-8 text-center">
            <p className="text-sm text-[#9CA3B5]">
              No scheduled {categoryFilter} group block on {dayMeta.label}—open
              gym floor and trainer assistance remain available from 6:00 AM to
              10:40 PM.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSessions.map((session) => (
              <Card key={session.id} className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9CA3B5]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#F0D3B5] tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
                      {session.time}
                    </span>
                    <span>
                      {session.category} · {session.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#F7F3EE]">
                    {session.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#9CA3B5]">{session.coach}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1F2A44] flex items-center gap-1.5 text-xs text-[#9CA3B5]">
                  <MapPin className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>{session.zone}</span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
