import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../content/communityData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { SEO } from './SEO';

const GALLERY_CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Community Events',
  'Workshops',
  'Hackathons',
  'Team Activities',
  'Student Meetups',
];

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | GalleryItem['category']
  >('All');

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SEO
        title="Nexora Community Gallery — Student Events & Activities"
        description="Browse the Nexora community gallery across workshops, hackathons, student meetups, and team coordination activities."
        pathname="/gallery"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/gallery',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          description: 'Browse the Nexora community gallery across workshops, hackathons, student meetups, and team coordination activities.',
        }}
      />
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-sm font-body text-[#4E526E]">
          Gallery frames below use clearly marked replaceable placeholder visuals until
          actual Nexora event and team photographs are added.
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] self-start"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-lg font-label text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#6D4AFF] text-white'
                    : 'text-[#4E526E] hover:text-[#15172A] hover:bg-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <figure className="h-full rounded-2xl overflow-hidden bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col">
                {item.image ? (
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.title}
                    className="w-full h-56 object-cover border-b border-[#E5E3F4]"
                  />
                ) : (
                  <div className="w-full h-56 bg-gradient-to-br from-[#F7F6FF] via-white to-[#EEF2FF] border-b border-[#E5E3F4] flex flex-col items-center justify-center gap-2.5 p-6 text-center">
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#E5E3F4] flex items-center justify-center text-[#6D4AFF]">
                      <Camera className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-label text-xs font-semibold text-[#4E526E]">
                      Replaceable Photo Slot
                    </span>
                  </div>
                )}

                <figcaption className="p-5 flex flex-col gap-1.5">
                  <span className="font-label text-xs font-bold text-[#6D4AFF]">
                    {item.category}
                  </span>
                  <h2 className="font-headline text-base font-bold text-[#15172A]">
                    {item.title}
                  </h2>
                  <p className="font-body text-xs leading-5 text-[#4E526E]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};
