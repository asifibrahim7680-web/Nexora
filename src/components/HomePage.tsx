import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Compass,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ACTIVITIES,
  ActivityItem,
  COMMUNITY_IMAGES,
  COMMUNITY_INFO,
  CommunityEvent,
  IMPACT_PILLARS,
  SAMPLE_EVENTS,
  SAMPLE_TESTIMONIALS,
} from '../content/communityData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { SEO } from './SEO';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectActivity: (activity: ActivityItem) => void;
  onSelectEvent: (event: CommunityEvent) => void;
}

const PILLAR_STYLES: Record<'purple' | 'blue' | 'orange', string> = {
  purple: 'bg-[#6D4AFF]/10 text-[#6D4AFF]',
  blue: 'bg-[#2563EB]/10 text-[#2563EB]',
  orange: 'bg-[#FF795C]/14 text-[#D94F32]',
};

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectActivity,
  onSelectEvent,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const featuredActivities = ACTIVITIES.slice(0, 4);
  const upcomingSampleEvents = SAMPLE_EVENTS.filter(
    (ev) => ev.timeline === 'Upcoming'
  ).slice(0, 3);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <SEO
        title="Nexora — Learn. Lead. Connect. Grow."
        description="Nexora is an inclusive student-led community founded by Aafreen Taj connecting students across colleges through workshops, hackathons, leadership programs, and collaborative projects."
        pathname="/"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          founder: {
            '@type': 'Person',
            name: 'Aafreen Taj',
            jobTitle: 'Founder',
            url: 'https://www.linkedin.com/in/aafreen-taj-n-322a5a380',
          },
          member: [
            {
              '@type': 'Person',
              name: 'Thwaha Shuhaib',
              jobTitle: 'Co-founder',
              url: 'https://www.linkedin.com/in/thwaha-shuhaib',
              sameAs: ['https://github.com/infinity0308', 'https://thaha.in'],
            },
            {
              '@type': 'Person',
              name: 'Asif Ibrahim',
              jobTitle: 'Co-founder',
              url: 'https://www.linkedin.com/in/aasif-ibrahim-135b9b371',
            },
          ],
          description: 'Nexora is an inclusive student-led community connecting students across colleges through workshops, hackathons, leadership programs, and collaborative projects.',
          address: {
            '@type': 'Place',
            address: 'Inter-College Student Network · Online & Campus Chapters',
          },
        }}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F7F6FF] border-b border-[#E5E3F4] py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#6D4AFF]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#FF795C]/12 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="font-label text-xs font-bold tracking-[0.14em] uppercase text-[#6D4AFF]">
              {COMMUNITY_INFO.name} · {COMMUNITY_INFO.tagline}
            </p>

            <h1 className="font-display text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.12] tracking-[-1px] font-bold text-[#15172A] text-balance">
              Where Students{' '}
              <span className="bg-gradient-to-r from-[#6D4AFF] via-[#2563EB] to-[#FF795C] bg-clip-text text-transparent">
                Connect, Learn and Grow
              </span>{' '}
              Together.
            </h1>

            <p className="font-body text-base sm:text-lg leading-7 text-[#4E526E] text-pretty max-w-prose">
              An inclusive student community empowering the next generation through
              collaboration, innovation, leadership and opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="/membership"
                onClick={(e) => handleNav(e, '/membership')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#5535E0] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4AFF]"
              >
                <span>Join Our Community</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="/activities"
                onClick={(e) => handleNav(e, '/activities')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#15172A] border border-[#E5E3F4] font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4AFF]"
              >
                <span>Explore Our Activities</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl bg-white border border-[#E5E3F4] p-3">
              <ResilientImage
                src={COMMUNITY_IMAGES.hero}
                alt="Illustration of students connecting and collaborating across university platforms"
                fallbackLabel="Nexora Student Network"
                className="w-full aspect-video object-cover rounded-xl"
              />

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -bottom-5 left-6 px-4 py-3 rounded-xl bg-white/92 backdrop-blur-md border border-[#E5E3F4] shadow-sm"
              >
                <div className="w-9 h-9 rounded-lg bg-[#6D4AFF]/12 text-[#6D4AFF] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-xs font-bold text-[#15172A]">
                    Student-Led Network
                  </span>
                  <span className="font-body text-[11px] text-[#4E526E]">
                    Connecting Colleges &amp; Learners
                  </span>
                </div>
              </motion.div>

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -top-4 right-6 px-4 py-3 rounded-xl bg-white/92 backdrop-blur-md border border-[#E5E3F4] shadow-sm"
              >
                <div className="w-9 h-9 rounded-lg bg-[#FF795C]/15 text-[#D94F32] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-xs font-bold text-[#15172A]">
                    Workshops &amp; Hackathons
                  </span>
                  <span className="font-body text-[11px] text-[#4E526E]">
                    Practical Peer Learning
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome & Community Introduction */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#2563EB]">
              Welcome to {COMMUNITY_INFO.name}
            </span>
            <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-[#15172A] text-balance">
              A welcoming space built by students, for students across every campus.
            </h2>
            <p className="font-body text-base leading-7 text-[#4E526E] text-pretty">
              Founded by {COMMUNITY_INFO.founder}, {COMMUNITY_INFO.name} brings curious
              learners from different colleges and universities together. Whether you are
              exploring technology for the first time, practicing communication and
              leadership, or looking for teammates to build a project, you belong here.
            </p>
            <div className="pt-2">
              <a
                href="/about"
                onClick={(e) => handleNav(e, '/about')}
                className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-[#6D4AFF] hover:text-[#5535E0] transition-colors"
              >
                <span>Read Our Community Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="p-7 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-4">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#E5E3F4] flex items-center justify-center text-[#6D4AFF]">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-lg font-bold text-[#15172A]">
                Why Students Gather Here
              </h3>
              <p className="font-body text-sm leading-6 text-[#4E526E]">
                College classrooms give us foundations—peer communities help us apply them.
                At {COMMUNITY_INFO.name}, students share experiences openly, practice
                leadership safely, and grow together across campuses.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Impact (Qualitative Focus — No Fabricated Statistics) */}
      <section className="py-16 lg:py-20 bg-[#F7F6FF] border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#6D4AFF]">
              Our Impact Focus
            </span>
            <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-[#15172A] text-balance">
              How our student network creates meaningful everyday value.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {IMPACT_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.id} delay={idx * 0.04}>
                <article className="h-full p-6 rounded-2xl bg-white border border-[#E5E3F4] flex flex-col gap-3">
                  <span
                    className={`self-start px-2.5 py-1 rounded-md font-mono text-xs font-semibold ${
                      PILLAR_STYLES[pillar.accent]
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="font-headline text-lg font-bold text-[#15172A]">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-sm leading-6 text-[#4E526E]">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Activities */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#FF795C]">
                Featured Activities
              </span>
              <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-[#15172A] text-balance">
                Hands-on ways to learn, build, and lead.
              </h2>
            </div>
            <a
              href="/activities"
              onClick={(e) => handleNav(e, '/activities')}
              className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-[#6D4AFF] hover:text-[#5535E0] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View All 10 Activities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {featuredActivities.map((activity, idx) => (
              <Reveal key={activity.id} delay={idx * 0.04}>
                <article className="h-full p-6 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col justify-between gap-4 hover:bg-white hover:border-[#6D4AFF] transition-colors">
                  <div className="flex flex-col gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#6D4AFF]">
                      {activity.number} · {activity.format}
                    </span>
                    <h3 className="font-headline text-lg font-bold text-[#15172A]">
                      {activity.title}
                    </h3>
                    <p className="font-body text-sm leading-6 text-[#4E526E]">
                      {activity.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectActivity(activity)}
                    className="self-start inline-flex items-center gap-1.5 font-label text-xs font-semibold text-[#6D4AFF] hover:text-[#5535E0]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Sample Events */}
      <section className="py-16 lg:py-20 bg-[#F7F6FF] border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#2563EB]">
                Upcoming Events (Sample Formats)
              </span>
              <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-[#15172A] text-balance">
                Workshops, hackathons, and student meetups.
              </h2>
            </div>
            <a
              href="/events"
              onClick={(e) => handleNav(e, '/events')}
              className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-[#6D4AFF] hover:text-[#5535E0] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Explore Events Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {upcomingSampleEvents.map((ev, idx) => (
              <Reveal key={ev.id} delay={idx * 0.05}>
                <article className="h-full rounded-2xl overflow-hidden bg-white border border-[#E5E3F4] flex flex-col justify-between hover:border-[#6D4AFF] transition-colors">
                  <div>
                    <ResilientImage
                      src={ev.image}
                      alt={ev.imageAlt}
                      fallbackLabel={ev.title}
                      className="w-full h-44 object-cover border-b border-[#E5E3F4]"
                    />
                    <div className="p-6 flex flex-col gap-2.5">
                      <div className="flex items-center gap-2 text-xs font-label text-[#717591]">
                        <span className="font-bold text-[#2563EB]">{ev.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ev.sampleLabel}</span>
                      </div>
                      <h3 className="font-headline text-lg font-bold text-[#15172A]">
                        {ev.title}
                      </h3>
                      <p className="font-body text-sm leading-6 text-[#4E526E]">
                        {ev.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-[#E5E3F4] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-label text-[#717591]">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{ev.mode}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectEvent(ev)}
                      className="font-label text-xs font-semibold text-[#6D4AFF] hover:text-[#5535E0] whitespace-nowrap shrink-0"
                    >
                      View &amp; Register
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonials (Clearly Labelled Placeholders) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#6D4AFF]">
              Student Voices (Placeholder Slots)
            </span>
            <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-[#15172A] text-balance">
              Space reserved for reflections from our student members.
            </h2>
            <p className="font-body text-sm text-[#4E526E]">
              Sample placeholders shown below until real student reflections are collected.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="p-7 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <Quote className="w-6 h-6 text-[#6D4AFF]" aria-hidden="true" />
                  <p className="font-body text-[15px] leading-6 text-[#15172A]">
                    {item.quote}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5E3F4] flex flex-col gap-0.5">
                  <span className="font-headline text-sm font-bold text-[#15172A]">
                    {item.authorLabel}
                  </span>
                  <span className="font-label text-xs text-[#4E526E]">
                    {item.collegeLabel} · {item.note}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Community Joining Section */}
      <section className="py-16 lg:py-20 bg-[#F7F6FF] border-b border-[#E5E3F4]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl bg-[#15172A] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#FF795C]">
                {COMMUNITY_INFO.tagline}
              </span>
              <h2 className="font-headline text-[26px] sm:text-[34px] leading-[1.2] font-bold text-white text-balance">
                Your Journey Starts With One Connection.
              </h2>
              <p className="font-body text-[15px] leading-6 text-[#B7BBD4]">
                Become part of {COMMUNITY_INFO.name} to connect with students across
                colleges, join upcoming workshops, and explore volunteer or chapter
                leadership roles.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/membership"
                onClick={(e) => handleNav(e, '/membership')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold whitespace-nowrap hover:bg-[#5535E0] transition-colors"
              >
                <span>Join Our Community</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/chapters"
                onClick={(e) => handleNav(e, '/chapters')}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#1E213A] text-white border border-[#2D3152] font-label text-sm font-semibold whitespace-nowrap hover:border-[#FF795C] transition-colors"
              >
                <span>Explore Chapters</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
