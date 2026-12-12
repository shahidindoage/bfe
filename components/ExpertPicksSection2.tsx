import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { findTravelItinerary } from '../lib/travel';
import type { TravelItinerary } from '../lib/travel';

// One entry per card, in display order: the key is the heading shown on the card, the value is a
// journey slug from TRAVEL_ITINERARIES in lib/travel.ts — it supplies the photo and the page the card links to.
const EXPERT_PICKS: Record<string, string> = {
  'Central Asia': 'the-best-of-the-five-stan-tour',
  Japan: 'classic-japan-tokyo-to-hiroshima',
  Mauritius: 'mauritius-dream-discover-explore',
  Azerbaijan: 'azerbaijan-land-of-fire',
  'Dubai & Abu Dhabi': 'dubai-abu-dhabi',
  Turkey: 'turkey',
};

interface ExpertPick {
  heading: string;
  itinerary: TravelItinerary;
}

const FEATURED_PICKS = Object.entries(EXPERT_PICKS)
  .map(([heading, slug]) => ({ heading, itinerary: findTravelItinerary(slug) }))
  .filter((pick): pick is ExpertPick => pick.itinerary !== null);

export const ExpertPicksSection2: React.FC = () => {
  return (
    <section
      id="picks"
      className="py-24 sm:py-28 lg:py-32 bg-[#686868] relative overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching PackagesSection header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-8 h-[1px] bg-[#ffd166]" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold text-[#ffd166] uppercase font-sans">
                Expert Picks
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08]">
              Destinations to <span className="italic font-normal text-[#ffd166]">Inspire You</span>
            </h2>
          </div>

          <div className="max-w-sm md:text-right">
            <p className="text-xs sm:text-[13px] font-sans text-white/90 font-light leading-relaxed">
              Handpicked by our destination specialists — each one becomes a private journey shaped around you.
            </p>
          </div>
        </div>

        {/* Tall image tiles, heading beneath */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-y-12">
          {FEATURED_PICKS.map((pick) => (
            <Link
              key={pick.itinerary.slug}
              href={`/luxury-travel/${pick.itinerary.slug}`}
              className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd166]"
              aria-label={`Discover: ${pick.heading}`}
            >
              <div className="relative h-[380px] sm:h-[420px] lg:h-[460px] overflow-hidden bg-white/10 border border-white/15">
                <img
                  src={pick.itinerary.heroImage}
                  alt={pick.heading}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Soft bottom scrim so the tile keeps depth without text on it */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Heading only */}
              <div className="flex items-center justify-center gap-2.5 mt-5">
                <h3 className="font-serif text-2xl sm:text-[28px] text-white tracking-tight group-hover:text-[#ffd166] transition-colors">
                  {pick.heading}
                </h3>
                <ArrowRight className="w-4 h-4 text-[#ffd166] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
