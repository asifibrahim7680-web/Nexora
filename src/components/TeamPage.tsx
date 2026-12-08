import React from 'react';
import { ArrowRight, UserCheck, Users } from 'lucide-react';
import { COMMUNITY_IMAGES, TEAM_GROUPS } from '../content/communityData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface TeamPageProps {
  onNavigate: (path: string) => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({ onNavigate }) => {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-14">
        <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-sm font-body text-[#4E526E]">
          Nexora is founded and organized by{' '}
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
                            <span>Community Founder</span>
                          </span>
                        ) : (
                          <span className="font-semibold text-[#2563EB]">
                            Editable Placeholder Profile
                          </span>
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
