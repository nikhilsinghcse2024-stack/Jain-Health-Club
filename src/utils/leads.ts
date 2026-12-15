import { siteConfig } from '../data/siteConfig';
import type { LeadRecord } from '../types/site';
import { getDayHours } from './hours';

const STORAGE_KEY = 'jhc_leads_v1';

export type NewLeadInput = Omit<LeadRecord, 'id' | 'createdAt'>;

export function getStoredLeads(): LeadRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LeadRecord[]) : [];
  } catch {
    return [];
  }
}

export function clearStoredLeads(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function buildWhatsAppLeadUrl(lead: NewLeadInput): string {
  const dayLabel = getDayHours(lead.preferredDay).label;
  const lines = [
    `Hello ${siteConfig.brand.name}, I would like to book a visit / free trial.`,
    '',
    `*Name:* ${lead.name}`,
    `*Phone:* ${lead.phone}`,
    lead.email ? `*Email:* ${lead.email}` : null,
    `*Goal:* ${lead.goal}`,
    `*Preferred Plan:* ${lead.preferredPlan}`,
    `*Preferred Day:* ${dayLabel}`,
    `*Preferred Time:* ${lead.preferredTimeSlot}`,
    lead.message ? `*Note:* ${lead.message}` : null,
    '',
    `Sent from ${siteConfig.brand.name} website (Kamla Nagar, Agra).`,
  ].filter(Boolean);

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}

/**
 * Isolated lead submission pipeline.
 * Currently persists to localStorage and prepares the WhatsApp handoff URL.
 * Replace the storage block below with a fetch('/api/leads', ...) call when adding a backend.
 */
export async function submitLead(input: NewLeadInput): Promise<{
  record: LeadRecord;
  whatsappUrl: string;
}> {
  const record: LeadRecord = {
    ...input,
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };

  // Simulated short processing tick for responsive button feedback
  await new Promise((resolve) => setTimeout(resolve, 350));

  if (typeof window !== 'undefined') {
    const existing = getStoredLeads();
    const updated = [record, ...existing];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('jhc:leads-updated'));
  }

  const whatsappUrl = buildWhatsAppLeadUrl(input);

  // Trigger WhatsApp via hidden anchor / navigation without window.open popup blocking
  if (typeof document !== 'undefined') {
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  return { record, whatsappUrl };
}

export function exportLeadsToCsv(leads: LeadRecord[]): void {
  const headers = [
    'ID',
    'Submitted At',
    'Name',
    'Phone',
    'Email',
    'Goal',
    'Preferred Plan',
    'Preferred Day',
    'Preferred Time Slot',
    'Message',
    'Source',
  ];

  const escapeCsv = (value: string | undefined) => {
    const safe = (value ?? '').replace(/"/g, '""');
    return `"${safe}"`;
  };

  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.createdAt,
      lead.name,
      lead.phone,
      lead.email ?? '',
      lead.goal,
      lead.preferredPlan,
      lead.preferredDay,
      lead.preferredTimeSlot,
      lead.message ?? '',
      lead.source,
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `jain-health-club-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Validates a 10-digit Indian mobile number (accepts optional +91 / 0 / spaces).
 */
export function validateIndianPhone(raw: string): {
  valid: boolean;
  cleaned: string;
} {
  const digits = raw.replace(/\D/g, '');
  let normalized = digits;
  if (digits.length === 12 && digits.startsWith('91')) {
    normalized = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    normalized = digits.slice(1);
  }

  const valid = /^[6-9]\d{9}$/.test(normalized);
  return { valid, cleaned: normalized };
}
