import React, { useState } from 'react';
import { Calendar, ArrowRight, MapPin } from 'lucide-react';
import {
  CommunityEvent,
  EventCategory,
  SAMPLE_EVENTS,
} from '../content/communityData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { SEO } from './SEO';

interface EventsPageProps {
  onSelectEvent: (event: CommunityEvent) => void;
}

const EVENT_CATEGORIES: Array<'All' | EventCategory> = [
  'All',
  'Workshops',
  'Hackathons',
  'Webinars',
  'Competitions',
  'Community Meetups',
];

export const EventsPage: React.FC<EventsPageProps> = ({ onSelectEvent }) => {
  const [timelineFilter, setTimelineFilter] = useState<'All' | 'Upcoming' | 'Past'>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | EventCategory>('All');

  const filteredEvents = SAMPLE_EVENTS.filter((ev) => {
    const matchesTimeline =
      timelineFilter === 'All' || ev.timeline === timelineFilter;
    const matchesCategory =
      categoryFilter === 'All' || ev.category === categoryFilter;
    return matchesTimeline && matchesCategory;
  });

  return (
    <>
      <SEO
        title="Nexora Events — Workshops, Hackathons & Meetups"
        description="Browse upcoming and past sample event formats at Nexora across technical workshops, coding contests, webinars, and student networking circles."
        pathname="/events"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/events',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          description: 'Browse upcoming and past sample event formats at Nexora across technical workshops, coding contests, webinars, and student networking circles.',
        }}
      />
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        {/* Notice about sample events */}
        <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-sm font-body text-[#4E526E]">
          <span className="font-semibold text-[#15172A]">Sample Event Formats:</span>{' '}
          Events shown below are clearly labelled example formats demonstrating how
          Nexora workshops, hackathons, webinars, competitions, and meetups operate.
          Submitting a registration records your interest in our database.
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] self-start"
            role="tablist"
            aria-label="Filter events by upcoming or past"
          >
            {(['All', 'Upcoming', 'Past'] as const).map((tab) => {
              const isActive = timelineFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTimelineFilter(tab)}
                  className={`px-4 py-2 rounded-lg font-label text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#6D4AFF] text-white'
                      : 'text-[#4E526E] hover:text-[#15172A] hover:bg-white'
                  }`}
                >
                  {tab === 'All' ? 'All Events' : `${tab} Events`}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] self-start lg:self-auto"
            role="tablist"
            aria-label="Filter events by category"
          >
            {EVENT_CATEGORIES.map((cat) => {
              const isActive = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg font-label text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#4E526E] hover:text-[#15172A] hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="p-10 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] text-center flex flex-col items-center gap-3">
            <p className="font-headline text-lg font-bold text-[#15172A]">
              No sample events match the selected filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setTimelineFilter('All');
                setCategoryFilter('All');
              }}
              className="px-4 py-2 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredEvents.map((ev, idx) => (
              <Reveal key={ev.id} delay={idx * 0.04}>
                <article className="h-full rounded-2xl overflow-hidden bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col justify-between hover:bg-white hover:border-[#6D4AFF] transition-colors">
                  <div>
                    <ResilientImage
                      src={ev.image}
                      alt={ev.imageAlt}
                      fallbackLabel={ev.title}
                      className="w-full h-48 object-cover border-b border-[#E5E3F4]"
                    />
                    <div className="p-6 flex flex-col gap-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-label">
                        <span className="font-bold text-[#6D4AFF]">{ev.category}</span>
                        <span aria-hidden="true" className="text-[#717591]">
                          ·
                        </span>
                        <span className="font-semibold text-[#D94F32]">{ev.timeline}</span>
                        <span aria-hidden="true" className="text-[#717591]">
                          ·
                        </span>
                        <span className="text-[#717591]">{ev.sampleLabel}</span>
                      </div>

                      <h2 className="font-headline text-lg font-bold text-[#15172A]">
                        {ev.title}
                      </h2>

                      <p className="font-body text-sm leading-6 text-[#4E526E]">
                        {ev.summary}
                      </p>

                      <div className="flex flex-col gap-1 pt-2 text-xs font-label text-[#717591]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{ev.dateLabel}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{ev.mode}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#E5E3F4] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectEvent(ev)}
                      className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-[#15172A] hover:text-[#6D4AFF]"
                    >
                      <span>Event Details</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectEvent(ev)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6D4AFF] text-white font-label text-xs font-semibold hover:bg-[#5535E0] transition-colors"
                    >
                      <span>{ev.timeline === 'Past' ? 'View Recap' : 'Register'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
    </>
  );
};
