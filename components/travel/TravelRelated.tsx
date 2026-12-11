'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { TRAVEL_ITINERARIES } from '../../lib/travel';

export const TravelRelated: React.FC<{ currentSlug: string }> = ({ currentSlug }) => {
  const router = useRouter();
  const sliderRef = useRef<HTMLDivElement>(null);

  const journeys = TRAVEL_ITINERARIES.filter((item) => item.slug !== currentSlug);

  if (journeys.length === 0) return null;

  const scrollSlider = (direction: -1 | 1) => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollBy({ left: direction * slider.clientWidth, behavior: 'smooth' });
  };

  return (
    <section
      id="related"
      className="scroll-mt-[132px] relative overflow-hidden bg-[#ededed] py-20 sm:py-24 lg:py-28 border-t border-stone-200/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-8 h-[1px] bg-[#fba500]" aria-hidden="true" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold text-[#fba500] uppercase font-sans">
                Other Itineraries
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#081726] leading-[1.08]">
              You might also{' '}
              <span className="italic font-normal text-[#fba500]">like</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 md:items-end md:text-right">
            {/* <Link
              href="/"
              className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#e69500] transition-colors hover:text-[#081726]"
            >
              <span>Explore all journeys</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link> */}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider(-1)}
                aria-label="Previous itineraries"
                className="flex h-9 w-9 items-center justify-center rounded-none border border-stone-300 bg-white text-stone-600 transition hover:border-[#fba500] hover:text-[#e69500] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fba500]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider(1)}
                aria-label="Next itineraries"
                className="flex h-9 w-9 items-center justify-center rounded-none border border-stone-300 bg-white text-stone-600 transition hover:border-[#fba500] hover:text-[#e69500] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fba500]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="grid grid-flow-col auto-cols-[85%] sm:auto-cols-[calc(50%_-_0.625rem)] lg:auto-cols-[calc(33.333%_-_0.834rem)] gap-5 overflow-x-auto snap-x snap-mandatory pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {journeys.map((journey) => (
            <button
              key={journey.slug}
              type="button"
              onClick={() => router.push(`/luxury-travel/${journey.slug}`)}
              aria-label={`View ${journey.title}`}
              className="group relative snap-start text-left rounded-none overflow-hidden h-[420px] sm:h-[460px] bg-stone-900 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#fba500]"
            >
              <img
                src={journey.heroImage}
                alt={journey.heroAlt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5" />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

              <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/25 text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-white font-semibold font-sans">
                {journey.durationDays} Days
              </span>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <h3 className="font-serif text-2xl sm:text-[28px] text-white tracking-tight leading-snug mb-3">
                  {journey.title}
                </h3>

                <p className="text-sm text-stone-200/90 font-light leading-relaxed mb-5 max-w-xs line-clamp-2">
                  {journey.overview[0] ?? journey.eyebrow}
                </p>

                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-[#ffd166] font-sans">
                  View journey
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
