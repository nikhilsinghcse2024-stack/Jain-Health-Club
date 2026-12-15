import React from 'react';
import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useIstStatus } from '../hooks/useIstStatus';
import { EnquiryForm } from '../components/EnquiryForm';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';

export function ContactSection() {
  const istStatus = useIstStatus();
  const todayKey = istStatus.currentDay.day;

  const whatsappDirect = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.brand.name}, I would like to visit the gym in Kamla Nagar, Agra.`
  )}`;

  return (
    <Section
      id="contact"
      kicker="Visit The Club"
      title="START YOUR TRIAL IN KAMLA NAGAR"
      subtitle="Drop by Kaveri Kunj, Rashmi Nagar or send your preferred timing below—we will confirm your slot directly on WhatsApp."
      className="bg-[#111827]/35 border-t border-[#1F2A44]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Enquiry Form */}
        <Card interactive={false} className="lg:col-span-6 p-6 sm:p-7">
          <h3 className="font-display text-2xl font-semibold uppercase tracking-tight text-[#F7F3EE] mb-1">
            Enquiry & Free Trial Booking
          </h3>
          <p className="text-xs text-[#9CA3B5] mb-5">
            Instant WhatsApp handoff · No spam calls · Monday–Saturday slots
          </p>
          <EnquiryForm source="contact_form" />
        </Card>

        {/* Right: Map + Contact Details + Weekly Hours Table */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* Map Embed */}
          <div className="overflow-hidden rounded-xl border border-[#1F2A44] bg-[#111827]">
            <iframe
              title="Jain Health Club Kamla Nagar Agra Location Map"
              src={siteConfig.contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-60 sm:h-64 border-0 grayscale-[20%] contrast-[1.05]"
            />
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#1F2A44]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                <div className="text-xs text-[#9CA3B5] leading-relaxed">
                  <p className="font-semibold text-[#F7F3EE]">
                    {siteConfig.contact.fullDisplayAddress}
                  </p>
                  <p>{siteConfig.contact.addressLine}</p>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                href={siteConfig.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="w-3.5 h-3.5" />
                Get Directions
              </Button>
            </div>
          </div>

          {/* Direct Contact + Weekly Opening Hours */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            <Card interactive={false} className="p-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-[#F0D3B5]">
                  Direct Contact
                </h3>

                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center gap-3 text-sm text-[#F7F3EE] hover:text-[#F0D3B5] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4A373] shrink-0" />
                  <span className="tabular-nums font-medium">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </a>

                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[#5EEAD4] hover:underline"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Front Desk</span>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 text-xs text-[#9CA3B5] hover:text-[#F7F3EE] break-all"
                >
                  <Mail className="w-4 h-4 text-[#D4A373] shrink-0" />
                  <span>
                    {siteConfig.contact.email}
                    {siteConfig.contact.emailIsPlaceholder ? ' (SAMPLE)' : ''}
                  </span>
                </a>
              </div>

              <div className="mt-5 pt-4 border-t border-[#1F2A44]">
                <p className="text-xs font-semibold text-[#5EEAD4]">
                  {istStatus.headline}
                </p>
                <p className="text-[11px] text-[#9CA3B5] mt-0.5">
                  {istStatus.sublabel}
                </p>
              </div>
            </Card>

            {/* Full Weekly Hours Table */}
            <Card interactive={false} className="p-5">
              <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-[#F0D3B5] mb-3">
                Opening Hours (IST)
              </h3>
              <dl className="divide-y divide-[#1F2A44] text-xs">
                {siteConfig.openingHours.map((day) => {
                  const isToday = day.day === todayKey;
                  return (
                    <div
                      key={day.day}
                      className={`py-2 flex items-center justify-between gap-2 ${
                        isToday ? 'text-[#F0D3B5] font-semibold' : 'text-[#9CA3B5]'
                      }`}
                    >
                      <dt>
                        {day.label}
                        {isToday ? ' (Today)' : ''}
                      </dt>
                      <dd
                        className={`tabular-nums ${
                          day.closed ? 'text-rose-300/90' : ''
                        }`}
                      >
                        {day.display}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
}
