import React from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Code,
  Compass,
  Cpu,
  GitBranch,
  Lightbulb,
  Mic,
  Terminal,
  Trophy,
  Users,
} from 'lucide-react';
import { ACTIVITIES, ActivityIconName, ActivityItem } from '../content/communityData';
import { Reveal } from './Reveal';
import { SEO } from './SEO';

interface ActivitiesPageProps {
  onSelectActivity: (activity: ActivityItem) => void;
}

const ACCENT_STYLES: Record<'purple' | 'blue' | 'orange', string> = {
  purple: 'bg-[#6D4AFF]/10 text-[#6D4AFF]',
  blue: 'bg-[#2563EB]/10 text-[#2563EB]',
  orange: 'bg-[#FF795C]/14 text-[#D94F32]',
};

const ActivityIcon: React.FC<{ name: ActivityIconName }> = ({ name }) => {
  switch (name) {
    case 'code':
      return <Code className="w-5 h-5" aria-hidden="true" />;
    case 'mic':
      return <Mic className="w-5 h-5" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
    case 'terminal':
      return <Terminal className="w-5 h-5" aria-hidden="true" />;
    case 'trophy':
      return <Trophy className="w-5 h-5" aria-hidden="true" />;
    case 'compass':
      return <Compass className="w-5 h-5" aria-hidden="true" />;
    case 'award':
      return <Award className="w-5 h-5" aria-hidden="true" />;
    case 'users':
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case 'git-branch':
      return <GitBranch className="w-5 h-5" aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className="w-5 h-5" aria-hidden="true" />;
  }
};

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({ onSelectActivity }) => {
  return (
    <>
      <SEO
        title="Nexora Activities — Workshops, Hackathons & Student Events"
        description="Explore 10 core student community formats at Nexora—from technical and communication workshops to hackathons, coding competitions, and innovation challenges."
        pathname="/activities"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/activities',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          description: 'Explore 10 core student community formats at Nexora—from technical and communication workshops to hackathons, coding competitions, and innovation challenges.',
        }}
      />
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {ACTIVITIES.map((activity, idx) => (
            <Reveal key={activity.id} delay={idx * 0.03}>
              <article className="h-full p-7 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col justify-between gap-6 hover:bg-white hover:border-[#6D4AFF] transition-colors">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        ACCENT_STYLES[activity.accent]
                      }`}
                    >
                      <ActivityIcon name={activity.icon} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#717591]">
                      {activity.number} · {activity.format}
                    </span>
                  </div>

                  <h2 className="font-headline text-xl font-bold text-[#15172A]">
                    {activity.title}
                  </h2>

                  <p className="font-body text-[15px] leading-6 text-[#4E526E]">
                    {activity.description}
                  </p>

                  <div className="flex flex-col gap-2 pt-2">
                    <span className="font-label text-xs font-bold uppercase tracking-wider text-[#15172A]">
                      Benefits for Students
                    </span>
                    <ul className="flex flex-col gap-1.5">
                      {activity.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 font-body text-sm text-[#4E526E]"
                        >
                          <Check
                            className="w-4 h-4 text-[#6D4AFF] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E3F4] flex justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectActivity(activity)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm font-label font-semibold text-[#6D4AFF] hover:bg-[#6D4AFF] hover:text-white hover:border-[#6D4AFF] transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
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
