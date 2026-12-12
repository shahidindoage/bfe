'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Compass,
  Layers,
  Lock,
  Minus,
  Plus,
  Sparkles,
} from 'lucide-react';
import { useSite } from './SiteProvider';
import { BucketListWizard } from './BucketListWizard';

const pexels = (id: string, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const ARCH_IMAGES = [
  {
    src: pexels('2923591', 900),
    alt: 'Desert dunes unfolding toward the horizon',
  },
  {
    src: pexels('1268855', 900),
    alt: 'A lantern-lit courtyard in Morocco',
  },
];

const STEPS = [
  {
    number: '01',
    icon: Compass,
    title: 'Dreamstorm Without Limits',
    copy:
      'Plan fearlessly. Spend fifteen minutes writing down every destination, feeling or experience that excites you — no budgets, no logistics, just the wow.',
    tone: 'bg-white/5 border-white/15',
  },
  {
    number: '02',
    icon: Layers,
    title: 'Categorize Your Ideas',
    copy:
      'Shape the list into themes: adventure, culture, nature, food. Tag each idea with the best time to visit so the dream begins to take form.',
    tone: 'bg-white/5 border-white/15',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Prioritize by Excitement & Ease',
    copy:
      'Rank each item by the joy it brings and how easily it can happen. Some become quick wins; others are worth years of anticipation.',
    tone: 'bg-white/5 border-white/15',
  },
  {
    number: '04',
    icon: CalendarDays,
    title: 'Set a Timeline & Budget',
    copy:
      'Choose one major journey every year or two, then slot smaller weekends in between. A dedicated travel fund turns intentions into departures.',
    tone: 'bg-white/5 border-white/15',
  },
];

const INSPIRING_IDEAS = [
  {
    title: 'Natural Wonders',
    copy: 'Marvel at the Northern Lights in Iceland or Victoria Falls in Africa.',
  },
  {
    title: 'Cultural Icons',
    copy: 'Explore the ruins of Machu Picchu in Peru or the Taj Mahal in India.',
  },
  {
    title: 'Bucket List Experiences',
    copy:
      'Go on a safari in South Africa, stay in an overwater villa in the Maldives, or drive the Scottish Highlands.',
  },
];

const FAQS = [
  {
    id: 'where-to-go',
    question: "I'm not sure where to go yet, can you help me decide?",
    answer:
      'Yes. We match each guest’s tastes to the world through a personal consultation, not automated algorithms or pre-packaged itineraries. We discuss how you want to feel, suggest destinations that fit, and align your dates with the best weather, cultural highlights and entry requirements.',
  },
  {
    id: 'planning-process',
    question: 'How does the custom travel planning process work?',
    answer:
      'You are paired with a travel consultant who specialises in your destination. Every itinerary starts from scratch: you share your vision, your consultant curates a draft, and together you refine the pace, stays and experiences until it feels right.',
  },
  {
    id: 'planning-timeline',
    question: 'How long does it take to design and finalise an itinerary?',
    answer:
      'Timing depends on the complexity of the trip. An initial draft follows your consultation; refinements can take a few days to a few weeks. We recommend planning six to nine months ahead, or ten to twelve months for peak seasons and exclusive stays.',
  },
  {
    id: 'modify-packages',
    question: 'Can the vacation and itinerary packages on your website be modified?',
    answer:
      'Yes. Every sample itinerary on our website is a starting point. Your consultant can adjust pacing, upgrade accommodation, add private experiences, or reshape the journey entirely around you.',
  },
];

export const BucketListPage: React.FC = () => {
  const { data: session, status } = useSession();
  const { openLogin } = useSite();
  const [openFaq, setOpenFaq] = useState<string | null>('where-to-go');

  const isAuthenticated = status === 'authenticated';
  const firstName = session?.user?.name?.trim().split(/\s+/)[0] ?? '';

  return (
    <div className="bg-[#686868] pt-[60px] sm:pt-[84px]">
      <section className="relative overflow-hidden bg-[#595959] pt-20 pb-16 sm:pt-24 sm:pb-20">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src="https://res.cloudinary.com/dnm6dyuaw/image/upload/v1794056940/Untitled-1.jpg_dmaxg6.jpg"
            alt=""
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2f2f2f]/95 via-[#2f2f2f]/75 to-[#2f2f2f]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#595959] via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#ffd166]" aria-hidden="true" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold text-[#ffd166] uppercase font-sans">
                The Art of Dreaming
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08] max-w-3xl">
              Create <span className="italic text-[#ffd166]">Bucket List</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm sm:text-base font-sans text-stone-200 font-light leading-relaxed">
              A travel bucket list begins with dreamstorming — the places, feelings and
              experiences you want to collect in this lifetime. The finest lists balance epic,
              once-in-a-lifetime dreams with smaller, more accessible adventures.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#686868] py-20 sm:py-24 lg:py-28">
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#fba500]/30 to-transparent"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div className="flex items-end justify-center gap-3 sm:gap-5">
              {ARCH_IMAGES.map((image, index) => (
                <div
                  key={image.src}
                  className={`relative overflow-hidden rounded-t-full bg-white/10 border border-white/15 shadow-[0_20px_50px_-24px_rgba(63,63,63,0.35)] ${
                    index === 0
                      ? 'w-1/2 h-[260px] sm:h-[360px] lg:h-[420px]'
                      : 'w-1/2 h-[220px] sm:h-[310px] lg:h-[360px] mb-6 sm:mb-10'
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3f3f3f]/25 via-transparent to-transparent" />
                </div>
              ))}
            </div>

            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-[1px] bg-[#ffd166]" aria-hidden="true" />
                <span className="text-[10px] sm:text-[11px] tracking-[0.32em] font-semibold text-[#ffd166] uppercase font-sans">
                  A Life Well Lived
                </span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-white leading-[1.08]">
                What are you <span className="italic text-[#ffd166]">waiting for?</span>
              </h2>

              <p className="mt-6 text-sm sm:text-[15px] text-white/85 leading-[1.9] font-light">
                We want to help you create your travel bucket list and start executing the
                places you have been dreaming of. A bucket list is a record of the experiences
                you want to try in this lifetime — and everyone deserves one.
              </p>

              <ul className="mt-8 space-y-5">
                {[
                  'A bucket list makes you stop and consider what you actually want to experience in this precious life.',
                  'A bucket list reminds you that this life is to be lived to its fullest.',
                  'A bucket list brings joy and satisfaction because it gives plan, purpose and clarity to life.',
                ].map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-1.5 w-2 h-2 shrink-0 rotate-45 bg-[#ffd166]" />
                    <span className="text-sm sm:text-[15px] text-white/85 leading-relaxed font-light">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 sm:py-24 lg:py-28 bg-[#686868] border-t border-white/10 ">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="w-8 h-[1px] bg-[#ffd166]" aria-hidden="true" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.32em] font-semibold text-[#ffd166] uppercase font-sans">
                A Simple Practice
              </span>
              <span className="w-8 h-[1px] bg-[#ffd166]" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-white leading-[1.08]">
              Here&rsquo;s how to <span className="italic text-[#ffd166]">create your list</span>
            </h2>
            <p className="mt-5 text-sm sm:text-[15px] text-white/75 leading-relaxed font-light">
              Use this gentle framework to turn a vague longing into a list you can actually
              travel.
            </p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className={`group relative rounded-none border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(63,63,63,0.35)] ${step.tone}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="w-10 h-10 rounded-full border border-white/15 bg-white/10 flex items-center justify-center text-white">
                      <Icon className="w-4.5 h-4.5" strokeWidth={1.5} />
                    </span>
                    <span className="font-serif italic text-2xl text-white/25">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-xl text-white leading-snug tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[13px] text-white/85 leading-relaxed font-light">
                    {step.copy}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-6 sm:mt-8 rounded-none border border-white/15 bg-white/5 p-6 sm:p-8 lg:p-10">
            <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-8 lg:gap-14">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                  Create with year &amp; month specifications — a mini list of ten.
                </h3>
                <p className="mt-4 text-sm text-white/85 leading-[1.85] font-light">
                  Share and get a partner in joy. With a bucket list and a few possible time
                  brackets in place, the next step is to share it with the people who matter.
                  You can even share your list with your partner, best friend, roommate or
                  siblings — anyone who might want to help or join you on your quest. They may
                  contribute ideas, encourage you, or turn an idea into a shared journey.
                </p>
              </div>

              <div>
                <p className="text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold text-[#ffd166] uppercase font-sans">
                  Inspiring Ideas to Get Started
                </p>
                <ul className="mt-5 space-y-4">
                  {INSPIRING_IDEAS.map((idea) => (
                    <li key={idea.title} className="flex gap-3">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#ffd166]" />
                      <p className="text-sm text-white/85 leading-relaxed font-light">
                        <span className="font-medium text-white">{idea.title}.</span>{' '}
                        {idea.copy}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-8 pt-6 border-t border-white/10 text-sm text-white/75 leading-relaxed font-light">
              Use this space to curate a list of outrageous travels for the future — then let us
              design the first one around you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28 bg-[#686868] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-[10px] sm:text-[11px] tracking-[0.32em] font-semibold text-[#ffd166] uppercase font-sans">
              Travel Wishlist
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl tracking-tight text-white leading-[1.08]">
              Create Your <span className="italic text-[#ffd166]">Bucket List</span>
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-white/75 leading-relaxed font-light">
              Plan your dream journey and save it for later.
            </p>
          </div>

          <div className="mt-12">
            {isAuthenticated ? (
              <div>
                <BucketListWizard userName={firstName} />
                <p className="mt-6 text-center text-xs text-white/65 font-light">
                  Already saved a journey?{' '}
                  <Link
                    href="/account"
                    className="text-[#ffd166] hover:text-white underline-offset-4 hover:underline transition-colors"
                  >
                    View your bucket lists
                  </Link>
                </p>
              </div>
            ) : (
              <div className="max-w-7xl mx-auto">
                <div className="rounded-none border border-white/15 bg-white/5 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.5)] px-6 sm:px-10 py-10 sm:py-12 text-center">
                  <div className="w-12 h-12 rounded-full border border-white/15 bg-white/10 flex items-center justify-center mx-auto">
                    <Lock className="w-5 h-5 text-[#ffd166]" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl sm:text-3xl text-white tracking-tight">
                    Login Required
                  </h3>
                  <p className="mt-3 text-sm text-white/75 leading-relaxed font-light max-w-sm mx-auto">
                    Please login first to create your bucket list, add wishlist items or send a
                    travel enquiry.
                  </p>
                  <button
                    type="button"
                    onClick={openLogin}
                    className="mt-7 inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-none border border-white/30 text-white hover:border-[#ffd166] hover:text-[#ffd166] text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase transition-colors cursor-pointer"
                  >
                    <span>Log In</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

         
        </div>
      </section>

 
    </div>
  );
};
