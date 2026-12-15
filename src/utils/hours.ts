import { siteConfig } from '../data/siteConfig';
import type { DayHours, DayKey, TimeSlotOption } from '../types/site';

export interface IstDateTimeParts {
  dayKey: DayKey;
  hour: number;
  minute: number;
  totalMinutes: number;
  formattedTime: string;
}

export interface GymOpenStatus {
  isOpen: boolean;
  isClosingSoon: boolean;
  isSunday: boolean;
  headline: string;
  sublabel: string;
  currentDay: DayHours;
  istTimeFormatted: string;
}

const WEEKDAY_TO_KEY: Record<string, DayKey> = {
  mon: 'monday',
  tue: 'tuesday',
  wed: 'wednesday',
  thu: 'thursday',
  fri: 'friday',
  sat: 'saturday',
  sun: 'sunday',
};

function parseHHMMToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function formatMinutes12h(minutes: number): string {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Always evaluates the current date and time in Asia/Kolkata (IST)
 * regardless of the visitor's local browser timezone.
 */
export function getIstDateTimeParts(date: Date = new Date()): IstDateTimeParts {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekdayRaw =
    parts.find((p) => p.type === 'weekday')?.value.toLowerCase().slice(0, 3) ?? 'mon';
  let hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  if (hour === 24) hour = 0;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const totalMinutes = hour * 60 + minute;

  return {
    dayKey: WEEKDAY_TO_KEY[weekdayRaw] ?? 'monday',
    hour,
    minute,
    totalMinutes,
    formattedTime: formatMinutes12h(totalMinutes),
  };
}

export function getDayHours(dayKey: DayKey): DayHours {
  return (
    siteConfig.openingHours.find((d) => d.day === dayKey) ??
    siteConfig.openingHours[0]
  );
}

export function computeGymStatus(date: Date = new Date()): GymOpenStatus {
  const ist = getIstDateTimeParts(date);
  const currentDay = getDayHours(ist.dayKey);

  if (currentDay.closed || !currentDay.openTime || !currentDay.closeTime) {
    return {
      isOpen: false,
      isClosingSoon: false,
      isSunday: true,
      headline: 'Closed today · opens Monday 6:00 AM',
      sublabel: 'Sunday recovery & sanitisation day',
      currentDay,
      istTimeFormatted: ist.formattedTime,
    };
  }

  const openMinutes = parseHHMMToMinutes(currentDay.openTime);
  const closeMinutes = parseHHMMToMinutes(currentDay.closeTime);
  const closeDisplay = formatMinutes12h(closeMinutes);
  const openDisplay = formatMinutes12h(openMinutes);

  if (ist.totalMinutes < openMinutes) {
    return {
      isOpen: false,
      isClosingSoon: false,
      isSunday: false,
      headline: `Closed · opens ${openDisplay}`,
      sublabel: `${currentDay.label} hours ${currentDay.display} IST`,
      currentDay,
      istTimeFormatted: ist.formattedTime,
    };
  }

  if (ist.totalMinutes >= closeMinutes) {
    const nextDayIsSunday = ist.dayKey === 'saturday';
    return {
      isOpen: false,
      isClosingSoon: false,
      isSunday: false,
      headline: nextDayIsSunday
        ? 'Closed · opens Monday 6:00 AM'
        : `Closed · opens ${openDisplay}`,
      sublabel: nextDayIsSunday
        ? 'Closed Sundays · Back Monday at 6:00 AM IST'
        : `Reopens tomorrow at ${openDisplay} IST`,
      currentDay,
      istTimeFormatted: ist.formattedTime,
    };
  }

  const minutesRemaining = closeMinutes - ist.totalMinutes;
  const isClosingSoon = minutesRemaining <= 30;

  return {
    isOpen: true,
    isClosingSoon,
    isSunday: false,
    headline: isClosingSoon
      ? `Closes soon · closes ${closeDisplay}`
      : `Open now · closes ${closeDisplay}`,
    sublabel: `${currentDay.label} · ${ist.formattedTime} IST`,
    currentDay,
    istTimeFormatted: ist.formattedTime,
  };
}

/**
 * Returns default preferred day for enquiry forms (never Sunday).
 */
export function getDefaultBookableDay(date: Date = new Date()): DayKey {
  const { dayKey } = getIstDateTimeParts(date);
  return dayKey === 'sunday' ? 'monday' : dayKey;
}

/**
 * Filters enquiry time slots strictly within opening hours for the selected day.
 * Returns disabled metadata for slots outside opening hours (or all on Sunday).
 */
export function getAvailableSlotsForDay(dayKey: DayKey): Array<{
  slot: TimeSlotOption;
  disabled: boolean;
  reason?: string;
}> {
  const day = getDayHours(dayKey);
  if (day.closed || !day.openTime || !day.closeTime) {
    return siteConfig.enquiryTimeSlots.map((slot) => ({
      slot,
      disabled: true,
      reason: 'Closed on Sundays',
    }));
  }

  const openMinutes = parseHHMMToMinutes(day.openTime);
  const closeMinutes = parseHHMMToMinutes(day.closeTime);

  return siteConfig.enquiryTimeSlots.map((slot) => {
    const withinHours =
      slot.startMinutes >= openMinutes && slot.endMinutes <= closeMinutes;
    return {
      slot,
      disabled: !withinHours,
      reason: withinHours ? undefined : 'Outside opening hours',
    };
  });
}
