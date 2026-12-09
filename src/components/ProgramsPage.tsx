import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PROGRAMS } from '../content/communityData';
import { Reveal } from './Reveal';
import { SEO } from './SEO';

interface ProgramsPageProps {
  onApplyProgram: (programTitle: string) => void;
}

const ACCENT_BORDER: Record<'purple' | 'blue' | 'orange', string> = {
  purple: 'text-[#6D4AFF]',
  blue: 'text-[#2563EB]',
  orange: 'text-[#D94F32]',
};

export const ProgramsPage: React.FC<ProgramsPageProps> = ({ onApplyProgram }) => {
  return (
    <>
      <SEO
        title="Nexora Programs — Campus Ambassador & Leadership"
        description="Explore Nexora programs including Campus Ambassador roles, Student Volunteering, Community Leadership, Internship Information sharing, and peer-led Skill Development."
        pathname="/programs"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/programs',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          description: 'Explore Nexora programs including Campus Ambassador roles, Student Volunteering, Community Leadership, Internship Information sharing, and peer-led Skill Development.',
        }}
      />
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-sm font-body text-[#4E526E]">
          Nexora programs focus on peer learning, community leadership, and verified
          information sharing. We do not make unverified job or internship placement
          guarantees—every opportunity is built through active participation and honest
          mentorship.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {PROGRAMS.map((program, idx) => (
            <Reveal key={program.id} delay={idx * 0.04}>
              <article className="h-full p-7 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col justify-between gap-6 hover:bg-white hover:border-[#6D4AFF] transition-colors">
                <div className="flex flex-col gap-4">
                  <span
                    className={`font-label text-xs font-bold uppercase tracking-wider ${
                      ACCENT_BORDER[program.accent]
                    }`}
                  >
                    {program.categoryLabel}
                  </span>

                  <h2 className="font-headline text-xl font-bold text-[#15172A]">
                    {program.title}
                  </h2>

                  <p className="font-body text-[15px] leading-6 text-[#4E526E]">
                    {program.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-[#15172A]">
                        Eligibility
                      </h3>
                      <ul className="flex flex-col gap-1.5">
                        {program.eligibility.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-5 text-[#4E526E]"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#2563EB] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-[#15172A]">
                        Student Benefits
                      </h3>
                      <ul className="flex flex-col gap-1.5">
                        {program.benefits.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-5 text-[#4E526E]"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#6D4AFF] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E3F4] flex justify-end">
                  <button
                    type="button"
                    onClick={() => onApplyProgram(program.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] transition-colors"
                  >
                    <span>Express Interest</span>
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
