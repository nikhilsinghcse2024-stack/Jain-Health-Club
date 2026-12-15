import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';

export function ReviewsSection() {
  const reviews = siteConfig.reviews.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, reviews.length]);

  const visibleReviews = [
    reviews[activeIndex],
    reviews[(activeIndex + 1) % reviews.length],
    reviews[(activeIndex + 2) % reviews.length],
  ];

  return (
    <Section
      id="reviews"
      kicker="Member Feedback"
      title="TRUSTED ACROSS KAMLA NAGAR"
      subtitle="Sample reviews are seeded below for layout verification—paste your real Google Business Profile reviews into siteConfig.ts."
      className="bg-[#111827]/35 border-y border-[#1F2A44]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Overall Rating & Breakdown */}
        <Card interactive={false} className="lg:col-span-4 p-6">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-5xl font-bold text-[#F7F3EE] tabular-nums">
              {siteConfig.reviews.averageRating}
            </span>
            <div>
              <div className="flex items-center gap-0.5 text-[#D4A373]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4A373]" />
                ))}
              </div>
              <p className="mt-1 text-xs text-[#9CA3B5] tabular-nums">
                Based on {siteConfig.reviews.totalReviewsCount} Google reviews (SAMPLE)
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            {siteConfig.reviews.breakdown.map((row) => (
              <div
                key={row.stars}
                className="flex items-center gap-3 text-xs text-[#9CA3B5] tabular-nums"
              >
                <span className="w-8 shrink-0">{row.stars}★</span>
                <div className="flex-1 h-2 rounded-full bg-[#0A0F1E] overflow-hidden border border-[#1F2A44]">
                  <div
                    className="h-full bg-rose-gold-gradient"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-9 text-right">{row.percent}%</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#1F2A44]">
            <Button
              variant="secondary"
              fullWidth
              href={siteConfig.contact.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Read all reviews on Google</span>
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </Card>

        {/* Swipeable Auto-Scrolling Review Carousel */}
        <div
          className="lg:col-span-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX;
            const delta = touchStartX - endX;
            if (delta > 40) nextSlide();
            if (delta < -40) prevSlide();
            setTouchStartX(null);
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Member reviews"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleReviews.map((review, idx) => (
              <Card
                key={`${review.id}-${idx}`}
                className="p-5 flex flex-col justify-between min-h-[235px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9CA3B5]">
                    <span className="font-medium text-[#D4A373]">
                      {review.tag}
                    </span>
                    <span className="text-[#D4A373]" aria-label={`${review.rating} out of 5 stars`}>
                      {'★'.repeat(review.rating)}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#F7F3EE]/90 leading-relaxed">
                    “{review.text}”
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#1F2A44]">
                  <p className="text-sm font-semibold text-[#F7F3EE]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#9CA3B5]">{review.date}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              {reviews.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 bg-[#D4A373]'
                      : 'w-2 bg-[#1F2A44] hover:bg-[#9CA3B5]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2A44] bg-[#111827] text-[#F7F3EE] hover:border-[#D4A373] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2A44] bg-[#111827] text-[#F7F3EE] hover:border-[#D4A373] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
