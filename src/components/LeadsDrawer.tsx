import React, { useEffect, useState } from 'react';
import { Download, Trash2, Users } from 'lucide-react';
import type { LeadRecord } from '../types/site';
import {
  clearStoredLeads,
  exportLeadsToCsv,
  getStoredLeads,
} from '../utils/leads';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

export function LeadsDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [leads, setLeads] = useState<LeadRecord[]>([]);

  const refresh = () => setLeads(getStoredLeads());

  useEffect(() => {
    refresh();
    const onUpdated = () => refresh();
    window.addEventListener('jhc:leads-updated', onUpdated);

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        refresh();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('jhc:leads-updated', onUpdated);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleClear = () => {
    clearStoredLeads();
    refresh();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      title="Captured Trial Leads"
      subtitle="Stored locally in this browser (Shortcut: Ctrl+Shift+L)."
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm text-[#9CA3B5]">
          <Users className="w-4 h-4 text-[#D4A373]" />
          <span className="tabular-nums font-medium text-[#F7F3EE]">
            {leads.length}
          </span>
          <span>enquiry{leads.length === 1 ? '' : 's'} recorded</span>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => exportLeadsToCsv(leads)}
            disabled={leads.length === 0}
          >
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            disabled={leads.length === 0}
          >
            <Trash2 className="w-4 h-4" />
            Clear All
          </Button>
        </div>
      </div>

      {leads.length === 0 ? (
        <div className="rounded-xl border border-[#1F2A44] bg-[#0A0F1E]/70 p-8 text-center">
          <p className="text-sm text-[#9CA3B5]">
            No enquiries captured yet. Submit the Free Trial modal or Contact
            form to see leads appear here.
          </p>
        </div>
      ) : (
        <div className="max-h-[55vh] overflow-y-auto space-y-3 pr-1">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="rounded-xl border border-[#1F2A44] bg-[#0A0F1E]/80 p-4 text-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-[#F7F3EE]">{lead.name}</p>
                <span className="text-xs text-[#9CA3B5] tabular-nums">
                  {new Date(lead.createdAt).toLocaleString('en-IN', {
                    timeZone: 'Asia/Kolkata',
                  })}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#D4A373] tabular-nums">
                {lead.phone}
                {lead.email ? ` · ${lead.email}` : ''}
              </p>
              <p className="mt-2 text-xs text-[#9CA3B5]">
                Goal: <span className="text-[#F7F3EE]">{lead.goal}</span> ·
                Plan:{' '}
                <span className="text-[#F7F3EE]">{lead.preferredPlan}</span> ·{' '}
                <span className="capitalize">{lead.preferredDay}</span> (
                {lead.preferredTimeSlot})
              </p>
              {lead.message && (
                <p className="mt-1.5 text-xs text-[#9CA3B5]/90">
                  “{lead.message}”
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
