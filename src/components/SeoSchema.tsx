import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export function SeoSchema() {
  useEffect(() => {
    const originUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : '';

    const openDays = siteConfig.openingHours
      .filter((d) => !d.closed && d.openTime && d.closeTime)
      .map((d) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${d.label}`,
        opens: d.openTime,
        closes: d.closeTime,
      }));

    const sameAs = [
      siteConfig.contact.instagramIsPlaceholder
        ? null
        : siteConfig.contact.instagramUrl,
      siteConfig.contact.facebookUrl.includes('sample')
        ? null
        : siteConfig.contact.facebookUrl,
    ].filter(Boolean);

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ExerciseGym',
      name: siteConfig.brand.name,
      description:
        'Premium gym in Kamla Nagar, Agra offering strength training, fat loss coaching, functional conditioning, and personal training.',
      url: originUrl || undefined,
      telephone: siteConfig.contact.phoneRaw,
      image: siteConfig.hero.image,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.contact.addressLine,
        addressLocality: 'Kamla Nagar, Agra',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: siteConfig.contact.coordinates.lat,
        longitude: siteConfig.contact.coordinates.lng,
      },
      openingHoursSpecification: openDays,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(siteConfig.reviews.averageRating),
        reviewCount: String(siteConfig.reviews.totalReviewsCount),
      },
      ...(sameAs.length > 0 ? { sameAs } : {}),
    };

    let script = document.getElementById(
      'jhc-jsonld-schema'
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'jhc-jsonld-schema';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);

    // Optional Google Analytics injection when ID is supplied in siteConfig.ts
    const gaId = siteConfig.analytics.googleAnalyticsId.trim();
    if (gaId && !document.getElementById('jhc-ga-script')) {
      const gaScript = document.createElement('script');
      gaScript.id = 'jhc-ga-script';
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(gaScript);

      const inlineScript = document.createElement('script');
      inlineScript.textContent = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`;
      document.head.appendChild(inlineScript);
    }
  }, []);

  return null;
}
