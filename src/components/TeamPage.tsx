import React, { useEffect } from 'react';
import { ArrowRight, UserCheck, Users, Linkedin } from 'lucide-react';
import { COMMUNITY_IMAGES, TEAM_GROUPS, COMMUNITY_INFO } from '../content/communityData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface TeamPageProps {
  onNavigate: (path: string) => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    const members = TEAM_GROUPS.flatMap((g) => g.members).filter((m) => !m.isPlaceholder);
    const ldJson = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: COMMUNITY_INFO.name,
      url: typeof window !== 'undefined' ? window.location.origin : '',
      logo: '/assets/uploads/logo.png',
      founder: {
        '@type': 'Person',
        name: 'Aafreen Taj',
        jobTitle: 'Founder',
        url: 'https://www.linkedin.com/in/aafreen-taj-n-322a5a380',
      },
      member: members.map((m) => {
        const sameAs: string[] = [];
        if (m.githubUrl) sameAs.push(m.githubUrl);
        if (m.websiteUrl) sameAs.push(m.websiteUrl);
        return {
          '@type': 'Person',
          name: m.name,
          jobTitle: m.role,
          url: m.linkedInUrl || undefined,
          sameAs: sameAs.length > 0 ? sameAs : undefined,
        };
      }),
    };
    const existing = document.getElementById('nexora-team-ld-json');
    if (existing) existing.remove();
    const script = document.createElement('script');
    script.id = 'nexora-team-ld-json';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(ldJson);
    document.head.appendChild(script);
    return () => {
      const el = document.getElementById('nexora-team-ld-json');
      if (el) el.remove();
    };
  }, []);

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-14">
        <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-sm font-body text-[#4E526E]">
          Nexora is founded by{' '}
          <span className="font-semibold text-[#15172A]">Aafreen Taj</span>. Core Team,
          Student Coordinator, Campus Ambassador, and Volunteer cards below are editable
          placeholder slots ready to be filled as student leaders join.
        </div>

        {TEAM_GROUPS.map((group) => (
          <div key={group.groupId} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <h2 className="font-headline text-2xl font-bold text-[#15172A]">
                {group.groupTitle}
              </h2>
              <p className="font-body text-sm leading-6 text-[#4E526E]">
                {group.groupDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {group.members.map((member, idx) => (
                <Reveal key={member.id} delay={idx * 0.04}>
                  <article
                    className={`h-full p-6 sm:p-7 rounded-2xl border flex flex-col sm:flex-row gap-6 items-start ${
                      member.isFounder
                        ? 'bg-[#F7F6FF] border-[#6D4AFF]'
                        : 'bg-white border-[#E5E3F4]'
                    }`}
                  >
                    {member.isFounder ? (
                      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white border border-[#E5E3F4] shrink-0">
                        <ResilientImage
                          src={COMMUNITY_IMAGES.emblem}
                          alt="Nexora Founder & Organizer emblem"
                          fallbackLabel="Aafreen Taj"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : member.imageUrl ? (
                      <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white border border-[#E5E3F4] shrink-0">
                        <ResilientImage
                          src={member.imageUrl}
                          alt={member.name}
                          fallbackLabel={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex items-center justify-center text-[#6D4AFF] shrink-0">
                        <Users className="w-6 h-6" aria-hidden="true" />
                      </div>
                    )}

                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-label">
                        {member.isFounder ? (
                          <span className="inline-flex items-center gap-1 font-bold text-[#6D4AFF]">
                            <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Founder</span>
                          </span>
                        ) : (
                          <span className="font-semibold text-[#2563EB]">
                            {member.role}
                          </span>
                        )}
                        {member.linkedInUrl && (
                          <>
                            <span aria-hidden="true" className="text-[#717591]">
                              ·
                            </span>
                            <a
                              href={member.linkedInUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[#0A66C2] underline underline-offset-4 hover:text-[#004182] transition-colors"
                            >
                              <Linkedin className="w-3 h-3" aria-hidden="true" />
                              <span>LinkedIn</span>
                            </a>
                          </>
                        )}
                        <span aria-hidden="true" className="text-[#717591]">
                          ·
                        </span>
                        <span className="text-[#717591]">{member.college}</span>
                      </div>

                      <h3 className="font-headline text-xl font-bold text-[#15172A]">
                        {member.name}
                      </h3>

                      <p className="font-label text-sm font-semibold text-[#6D4AFF]">
                        {member.role}
                      </p>

                      <p className="font-body text-sm leading-6 text-[#4E526E]">
                        {member.bio}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ))}

        <div className="p-8 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-xl">
            <h2 className="font-headline text-xl font-bold text-[#15172A]">
              Interested in Volunteering or Becoming a Coordinator?
            </h2>
            <p className="font-body text-sm text-[#4E526E]">
              Explore our Volunteer, Campus Ambassador, and Community Leadership programs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/programs')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#5535E0] transition-colors"
          >
            <span>Explore Programs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
