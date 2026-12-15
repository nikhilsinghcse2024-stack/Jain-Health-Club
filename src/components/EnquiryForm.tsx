import React, { useEffect, useState } from 'react';
import { CalendarOff, CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { DayKey } from '../types/site';
import {
  getAvailableSlotsForDay,
  getDefaultBookableDay,
} from '../utils/hours';
import { submitLead, validateIndianPhone } from '../utils/leads';
import { Button } from './ui/Button';

interface EnquiryFormProps {
  source: 'modal' | 'contact_form';
  defaultPlan?: string;
  onSuccess?: () => void;
}

const GOALS = [
  'Strength & Muscle Building',
  'Fat Loss & Recomposition',
  '1-on-1 Personal Training',
  'Cardio, Stamina & Fitness',
  'Beginner Onboarding',
];

export function EnquiryForm({
  source,
  defaultPlan = 'Performance Plus',
  onSuccess,
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState(GOALS[0]);
  const [preferredPlan, setPreferredPlan] = useState(defaultPlan);
  const [preferredDay, setPreferredDay] = useState<DayKey>(() =>
    getDefaultBookableDay()
  );
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(
    siteConfig.enquiryTimeSlots[3].label
  );
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    whatsappUrl: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (defaultPlan) {
      setPreferredPlan(defaultPlan);
    }
  }, [defaultPlan]);

  const slotOptions = getAvailableSlotsForDay(preferredDay);
  const isSelectedDayClosed =
    siteConfig.openingHours.find((d) => d.day === preferredDay)?.closed ?? false;

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const phoneCheck = validateIndianPhone(phone);
    if (!phoneCheck.valid) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (isSelectedDayClosed) {
      nextErrors.preferredDay =
        'The club is closed on Sundays. Please pick Monday–Saturday.';
    }
    const chosenSlot = slotOptions.find(
      (s) => s.slot.label === preferredTimeSlot
    );
    if (!chosenSlot || chosenSlot.disabled) {
      nextErrors.preferredTimeSlot =
        'Please select an available time slot within opening hours.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const { cleaned } = validateIndianPhone(phone);
      const { whatsappUrl } = await submitLead({
        name: name.trim(),
        phone: `+91 ${cleaned}`,
        email: email.trim() || undefined,
        goal,
        preferredPlan,
        preferredDay,
        preferredTimeSlot,
        message: message.trim() || undefined,
        source,
      });
      setSubmittedData({ whatsappUrl, name: name.trim() });
      onSuccess?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedData) {
    return (
      <div
        className="rounded-xl border border-[#5EEAD4]/40 bg-[#5EEAD4]/10 p-6 text-center"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#5EEAD4]/20 text-[#5EEAD4]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-display text-2xl uppercase tracking-tight text-[#F7F3EE]">
          Trial Request Saved, {submittedData.name}
        </h3>
        <p className="mt-2 text-sm text-[#9CA3B5] leading-relaxed">
          Your enquiry is saved and WhatsApp has been prepared with your
          preferred time slot. If WhatsApp did not open automatically, use the
          button below.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="whatsapp"
            href={submittedData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="w-4 h-4" />
            Open WhatsApp Message
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setSubmittedData(null);
              setMessage('');
            }}
          >
            Submit Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-lg bg-[#0A0F1E] border border-[#1F2A44] px-3.5 py-2.5 text-sm text-[#F7F3EE] placeholder:text-[#9CA3B5]/55 focus:border-[#D4A373] focus:outline-none transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${source}-name`}
            className="block text-xs font-medium text-[#F0D3B5] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id={`${source}-name`}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: '' }));
            }}
            placeholder="e.g. Rohan Sharma"
            className={inputBase}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${source}-phone`}
            className="block text-xs font-medium text-[#F0D3B5] mb-1.5"
          >
            Mobile Number (10 digits) *
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#9CA3B5] tabular-nums">
              +91
            </span>
            <input
              id={`${source}-phone`}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
              }}
              placeholder="98708 43870"
              className={`${inputBase} pl-11 tabular-nums`}
              aria-invalid={Boolean(errors.phone)}
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${source}-email`}
            className="block text-xs font-medium text-[#9CA3B5] mb-1.5"
          >
            Email (Optional)
          </label>
          <input
            id={`${source}-email`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: '' }));
            }}
            placeholder="you@example.com"
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${source}-goal`}
            className="block text-xs font-medium text-[#F0D3B5] mb-1.5"
          >
            Primary Fitness Goal
          </label>
          <select
            id={`${source}-goal`}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className={inputBase}
          >
            {GOALS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor={`${source}-plan`}
            className="block text-xs font-medium text-[#F0D3B5] mb-1.5"
          >
            Preferred Plan
          </label>
          <select
            id={`${source}-plan`}
            value={preferredPlan}
            onChange={(e) => setPreferredPlan(e.target.value)}
            className={inputBase}
          >
            <option value="Free Trial Visit">Free Trial Visit</option>
            {siteConfig.plans.tiers.map((tier) => (
              <option key={tier.id} value={tier.name}>
                {tier.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${source}-day`}
            className="block text-xs font-medium text-[#F0D3B5] mb-1.5"
          >
            Preferred Day
          </label>
          <select
            id={`${source}-day`}
            value={preferredDay}
            onChange={(e) => {
              setPreferredDay(e.target.value as DayKey);
              if (errors.preferredDay) {
                setErrors((p) => ({ ...p, preferredDay: '' }));
              }
            }}
            className={inputBase}
          >
            {siteConfig.openingHours.map((day) => (
              <option
                key={day.day}
                value={day.day}
                disabled={day.closed}
              >
                {day.label} {day.closed ? '(Closed)' : ''}
              </option>
            ))}
          </select>
          {errors.preferredDay && (
            <p className="mt-1 text-xs text-rose-400">{errors.preferredDay}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${source}-slot`}
            className="block text-xs font-medium text-[#F0D3B5] mb-1.5"
          >
            Time Slot (IST)
          </label>
          <select
            id={`${source}-slot`}
            value={preferredTimeSlot}
            onChange={(e) => {
              setPreferredTimeSlot(e.target.value);
              if (errors.preferredTimeSlot) {
                setErrors((p) => ({ ...p, preferredTimeSlot: '' }));
              }
            }}
            disabled={isSelectedDayClosed}
            className={inputBase}
          >
            {slotOptions.map(({ slot, disabled, reason }) => (
              <option key={slot.id} value={slot.label} disabled={disabled}>
                {slot.label}
                {disabled && reason ? ` — ${reason}` : ''}
              </option>
            ))}
          </select>
          {errors.preferredTimeSlot && (
            <p className="mt-1 text-xs text-rose-400">
              {errors.preferredTimeSlot}
            </p>
          )}
        </div>
      </div>

      <p className="flex items-center gap-2 text-xs text-[#9CA3B5]">
        <CalendarOff className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
        <span>
          Trial slots operate Monday to Saturday, 6:00 AM – 10:40 PM IST (Sundays closed).
        </span>
      </p>

      <div>
        <label
          htmlFor={`${source}-message`}
          className="block text-xs font-medium text-[#9CA3B5] mb-1.5"
        >
          Message or Questions (Optional)
        </label>
        <textarea
          id={`${source}-message`}
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any injuries, preferred coach focus, or timing notes..."
          className={inputBase}
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        fullWidth
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Preparing WhatsApp Booking...
          </>
        ) : (
          <>
            <MessageCircle className="w-4 h-4" />
            Confirm Free Trial on WhatsApp
          </>
        )}
      </Button>
    </form>
  );
}
