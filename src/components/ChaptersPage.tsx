import React from 'react';
import { ArrowRight, Building2, Compass, Users } from 'lucide-react';
import { CHAPTER_PLACEHOLDERS, COMMUNITY_IMAGES } from '../content/communityData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { SEO } from './SEO';

interface ChaptersPageProps {
  onStartChapter: () => void;
}

export const ChaptersPage: React.FC<ChaptersPageProps> = ({ onStartChapter }) => {
  return (
    <>
      <SEO
        title="Nexora College Chapters — Start a Campus Chapter"
        description="Bringing Nexora directly to student campuses. Connect your campus with an inter-college student ecosystem through Chapter Coordinators, peer activities, and collaborative events."
        pathname="/chapters"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/chapters',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          description: 'Bringing Nexora directly to student campuses through Chapter Coordinators, peer activities, and collaborative events.',
        }}
      />
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#6D4AFF]">
              Inter-College Network
            </span>
            <h2 className="font-headline text-[28px] md:text-[34px] leading-[1.2] font-bold text-[#15172A] text-balance">
              Connecting students across colleges and universities.
            </h2>
            <p className="font-body text-base leading-7 text-[#4E526E]">
              Nexora College Chapters allow student leads to bring workshops, study
              circles, and peer collaboration directly onto their campus while staying
              connected to the wider inter-college community.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-1.5">
                <Users className="w-5 h-5 text-[#6D4AFF]" aria-hidden="true" />
                <h3 className="font-headline text-sm font-bold text-[#15172A]">
                  Chapter Coordinators
                </h3>
                <p className="font-body text-xs leading-5 text-[#4E526E]">
                  Student organizers who coordinate campus meetups, workshops, and peer
                  communication.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-1.5">
                <Compass className="w-5 h-5 text-[#FF795C]" aria-hidden="true" />
                <h3 className="font-headline text-sm font-bold text-[#15172A]">
                  Student Participation
                </h3>
                <p className="font-body text-xs leading-5 text-[#4E526E]">
                  Open to learners from all academic years and streams who want to learn
                  and build together.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden bg-[#F7F6FF] border border-[#E5E3F4] p-2.5">
              <ResilientImage
                src={COMMUNITY_IMAGES.chapters}
                alt="Illustration of interconnected college campus chapters"
                fallbackLabel="Nexora College Chapters"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F7F6FF] border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#2563EB]">
                College Chapters &amp; Activities
              </span>
              <h2 className="font-headline text-[26px] md:text-[32px] font-bold text-[#15172A]">
                Chapter directory slots (ready for campus chapters).
              </h2>
              <p className="font-body text-sm text-[#4E526E]">
                Placeholder chapter cards below illustrate how local campus chapters and
                chapter activities will appear as colleges join Nexora.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartChapter}
              className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#5535E0] transition-colors"
            >
              <span>Start a Chapter</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CHAPTER_PLACEHOLDERS.map((chapter, idx) => (
              <Reveal key={chapter.id} delay={idx * 0.05}>
                <article className="h-full p-6 rounded-2xl bg-white border border-[#E5E3F4] flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6D4AFF]/10 text-[#6D4AFF] flex items-center justify-center">
                      <Building2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-label text-xs font-semibold text-[#2563EB]">
                      {chapter.status}
                    </span>
                    <h3 className="font-headline text-lg font-bold text-[#15172A]">
                      {chapter.name}
                    </h3>
                    <p className="font-body text-sm text-[#4E526E]">
                      {chapter.coordinatorSlot}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E5E3F4] font-label text-xs text-[#717591]">
                    Chapter Activities: {chapter.focusAreas}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
