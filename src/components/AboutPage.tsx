import React from 'react';
import { ArrowRight, BookOpen, Compass, Globe, Sparkles, Users } from 'lucide-react';
import { COMMUNITY_IMAGES, COMMUNITY_INFO } from '../content/communityData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { SEO } from './SEO';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const COMMUNITY_PILLARS = [
  {
    icon: Globe,
    title: 'Why the Community Was Created',
    text: `${COMMUNITY_INFO.name} was created to give students a welcoming, accessible space outside formal lecture halls—where curiosity is encouraged and everyone can learn alongside peers.`,
    color: 'text-[#6D4AFF] bg-[#6D4AFF]/10',
  },
  {
    icon: Users,
    title: 'The Importance of Student Networking',
    text: 'Meaningful connections built during college often become lifelong collaborations. Connecting across campuses exposes students to fresh perspectives and supportive peers.',
    color: 'text-[#2563EB] bg-[#2563EB]/10',
  },
  {
    icon: BookOpen,
    title: 'Learning Beyond Classrooms',
    text: 'Real-world growth happens when students experiment, build projects, ask questions freely, and apply concepts together in workshops, codeathons, and discussions.',
    color: 'text-[#D94F32] bg-[#FF795C]/12',
  },
  {
    icon: Sparkles,
    title: 'Collaboration Between Colleges',
    text: 'Students from engineering, design, management, and general degree programs rarely cross paths. Inter-college collaboration sparks richer ideas and stronger student teams.',
    color: 'text-[#6D4AFF] bg-[#6D4AFF]/10',
  },
  {
    icon: Compass,
    title: 'Building Confidence & Leadership',
    text: 'Hosting a session, moderating a Q&A, or coordinating a campus chapter gives students practical leadership and communication confidence early in their academic journey.',
    color: 'text-[#2563EB] bg-[#2563EB]/10',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      <SEO
        title="About Nexora — Our Story, Vision & Mission"
        description="Learn about Nexora, an inclusive student-led community founded by Aafreen Taj. Discover our vision, mission, and how inter-college collaboration empowers students across campuses."
        pathname="/about"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/about',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          founder: {
            '@type': 'Person',
            name: 'Aafreen Taj',
            jobTitle: 'Founder',
            url: 'https://www.linkedin.com/in/aafreen-taj-n-322a5a380',
          },
          description: 'Nexora is an inclusive student-led community connecting students across colleges through workshops, hackathons, leadership programs, and collaborative projects.',
        }}
      />
      {/* About Pillars */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#6D4AFF]">
                About Our Community
              </span>
              <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.6px] font-bold text-[#15172A] text-balance">
                More Than a Community. A Platform for Student Growth.
              </h2>
              <p className="font-body text-base leading-7 text-[#4E526E] text-pretty">
                {COMMUNITY_INFO.name} is a student-led community connecting learners from
                different colleges and universities. We believe growth accelerates when
                students support one another—sharing skills, building projects, and
                stepping into leadership opportunities together.
              </p>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden bg-[#F7F6FF] border border-[#E5E3F4] p-2.5">
                <ResilientImage
                  src={COMMUNITY_IMAGES.workshop}
                  alt="Students learning and collaborating together in a campus room"
                  fallbackLabel="Nexora Student Learning"
                  className="w-full aspect-[4/3] object-cover rounded-xl"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {COMMUNITY_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <article className="h-full p-6 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-lg font-bold text-[#15172A]">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm leading-6 text-[#4E526E]">
                      {item.text}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Vision & Mission */}
      <section className="py-16 lg:py-20 bg-[#F7F6FF] border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#2563EB]">
              Our Vision &amp; Mission
            </span>
            <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] font-bold text-[#15172A]">
              Guided by student empowerment and shared opportunity.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <Reveal className="h-full p-8 rounded-2xl bg-white border border-[#E5E3F4] flex flex-col gap-3">
              <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#6D4AFF]">
                Our Vision
              </span>
              <p className="font-headline text-xl leading-8 font-semibold text-[#15172A] text-pretty">
                &ldquo;To build a connected student ecosystem where every student gets the
                opportunity to learn, lead, innovate and grow.&rdquo;
              </p>
            </Reveal>

            <Reveal
              delay={0.06}
              className="h-full p-8 rounded-2xl bg-[#15172A] text-white flex flex-col gap-3"
            >
              <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#FF795C]">
                Our Mission
              </span>
              <p className="font-headline text-xl leading-8 font-semibold text-white text-pretty">
                &ldquo;To empower students through meaningful connections, practical
                learning, collaborative experiences and leadership opportunities.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founder & Organizer Section */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden bg-[#F7F6FF] border border-[#E5E3F4] p-4">
              <ResilientImage
                src={COMMUNITY_IMAGES.emblem}
                alt="Nexora student leadership and mentorship emblem"
                fallbackLabel="Founder & Organizer — Aafreen Taj"
                className="w-full aspect-square object-cover rounded-xl"
              />
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#FF795C]">
              Founder &amp; Organizer
            </span>
            <h2 className="font-headline text-[28px] md:text-[34px] font-bold text-[#15172A]">
              {COMMUNITY_INFO.founder}
            </h2>
            <p className="font-body text-base leading-7 text-[#4E526E] text-pretty">
              As the Founder and Organizer of {COMMUNITY_INFO.name},{' '}
              {COMMUNITY_INFO.founder} started this initiative with a clear focus on
              student empowerment, peer leadership, and cross-college collaboration. The
              goal is simple: ensure that motivated students do not have to navigate
              learning, skill-building, or career exploration alone.
            </p>
            <p className="font-body text-base leading-7 text-[#4E526E] text-pretty">
              Through community-driven workshops, collaborative projects, and inclusive
              leadership roles, {COMMUNITY_INFO.founder} encourages students from every
              academic background to take initiative, share knowledge openly, and help
              shape a supportive student ecosystem.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/team')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] transition-colors"
              >
                <span>Meet Our Community Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/membership')}
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#F7F6FF] text-[#15172A] border border-[#E5E3F4] font-label text-sm font-semibold hover:border-[#6D4AFF] transition-colors"
              >
                <span>Become a Member</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
