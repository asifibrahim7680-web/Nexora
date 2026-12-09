import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { MEMBERSHIP_BENEFITS } from '../content/communityData';
import { submitMembershipRecord } from '../lib/supabase';
import { Reveal } from './Reveal';
import { SEO } from './SEO';

interface MembershipFormState {
  fullName: string;
  email: string;
  collegeName: string;
  yearOfStudy: string;
  interests: string;
  motivation: string;
}

export const MembershipPage: React.FC = () => {
  const { user, profile, memberships, dataLoading, saveProfile, refreshUserData } =
    useAuth();

  const [formData, setFormData] = useState<MembershipFormState>({
    fullName: '',
    email: '',
    collegeName: '',
    yearOfStudy: '1st Year Undergraduate',
    interests: 'Technical Workshops & Hackathons',
    motivation: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    fullName: string;
  } | null>(null);

  useEffect(() => {
    if (profile || user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || profile?.fullName || '',
        email: prev.email || profile?.email || user?.email || '',
        collegeName: prev.collegeName || profile?.collegeName || '',
        yearOfStudy: profile?.yearOfStudy || prev.yearOfStudy,
        interests: profile?.interests || prev.interests,
        motivation: prev.motivation || profile?.motivation || '',
      }));
    }
  }, [profile, user]);

  const savedMembership = memberships[0] || null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    if (formData.fullName.trim().length < 2) {
      setSubmitError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setSubmitError('Please enter a valid email address.');
      return;
    }
    if (formData.collegeName.trim().length < 2) {
      setSubmitError('Please enter your college or university name.');
      return;
    }
    if (formData.motivation.trim().length < 15) {
      setSubmitError(
        'Please share a short note about what you want to learn or collaborate on (at least 15 characters).'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitMembershipRecord(formData, user?.id);
      if (user) {
        await saveProfile({
          fullName: formData.fullName,
          collegeName: formData.collegeName,
          yearOfStudy: formData.yearOfStudy,
          interests: formData.interests,
          motivation: formData.motivation,
        });
        await refreshUserData();
      }
      setSubmittedRecord({ id: result.id, fullName: formData.fullName.trim() });
      setFormData((prev) => ({
        ...prev,
        motivation: '',
      }));
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to submit membership right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Nexora Membership — Join the Student Community"
        description="Become a Nexora student member to join workshops, collaborate on projects, build leadership confidence, and connect across campuses. Open to students across all colleges and disciplines."
        pathname="/membership"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/membership',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          founder: {
            '@type': 'Person',
            name: 'Aafreen Taj',
            jobTitle: 'Founder',
            url: 'https://www.linkedin.com/in/aafreen-taj-n-322a5a380',
          },
          description: 'Become a Nexora student member to join workshops, collaborate on projects, build leadership confidence, and connect across campuses.',
        }}
      />
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <Reveal className="lg:col-span-5 flex flex-col gap-6">
          <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#6D4AFF]">
            Student Membership
          </span>
          <h2 className="font-headline text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.6px] font-bold text-[#15172A] text-balance">
            Your Journey Starts With One Connection.
          </h2>
          <p className="font-body text-base leading-7 text-[#4E526E]">
            Joining Nexora connects you to a supportive inter-college network where
            students learn new skills, collaborate on practical projects, and grow as
            leaders.
          </p>

          <div className="p-6 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-3.5">
            <h3 className="font-headline text-base font-bold text-[#15172A]">
              Why Join Nexora
            </h3>
            <ul className="flex flex-col gap-2.5">
              {MEMBERSHIP_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 font-body text-sm leading-6 text-[#4E526E]"
                >
                  <Check
                    className="w-4 h-4 text-[#6D4AFF] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-5">
            {dataLoading && (
              <div className="flex items-center gap-2 text-xs font-label text-[#4E526E]">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#6D4AFF]" aria-hidden="true" />
                <span>Loading your saved membership status...</span>
              </div>
            )}

            {savedMembership && !submittedRecord && (
              <div className="p-4 rounded-xl bg-white border border-[#6D4AFF]/30 flex flex-wrap items-center justify-between gap-2 text-xs font-label">
                <div className="flex items-center gap-2 text-[#15172A]">
                  <CheckCircle2 className="w-4 h-4 text-[#6D4AFF]" aria-hidden="true" />
                  <span>
                    Saved application:{' '}
                    <span className="font-mono font-semibold text-[#6D4AFF]">
                      {savedMembership.id}
                    </span>
                  </span>
                </div>
                <span className="capitalize text-[#2563EB] font-semibold">
                  Status: {savedMembership.status}
                </span>
              </div>
            )}

            {submittedRecord ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <CheckCircle2
                  className="w-10 h-10 text-[#6D4AFF]"
                  aria-hidden="true"
                />
                <h3 className="font-headline text-2xl font-bold text-[#15172A]">
                  Welcome to Nexora, {submittedRecord.fullName}!
                </h3>
                <p className="font-body text-[15px] leading-6 text-[#4E526E]">
                  Your student membership application has been saved to our community
                  database. Our organizing team will share upcoming session invites soon.
                </p>
                <div className="px-4 py-2.5 rounded-lg bg-white border border-[#E5E3F4] font-mono text-xs text-[#15172A]">
                  Member Reference: <span className="font-semibold">{submittedRecord.id}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-5 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] transition-colors"
                >
                  Register Another Student
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-xl font-bold text-[#15172A]">
                    Become a Member
                  </h3>
                  <p className="font-body text-sm text-[#4E526E]">
                    Open to students across all colleges, universities, and disciplines.
                  </p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-[#FFF2EF] border border-[#FF795C]/40 text-sm font-label text-[#B43B21]"
                  >
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#15172A]">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] placeholder-[#717591] focus:border-[#6D4AFF] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#15172A]">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@college.edu"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] placeholder-[#717591] focus:border-[#6D4AFF] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#15172A]">
                      College / University *
                    </span>
                    <input
                      type="text"
                      required
                      value={formData.collegeName}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, collegeName: e.target.value }))
                      }
                      placeholder="Enter your college name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] placeholder-[#717591] focus:border-[#6D4AFF] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#15172A]">
                      Year of Study
                    </span>
                    <select
                      value={formData.yearOfStudy}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, yearOfStudy: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] focus:border-[#6D4AFF] focus:outline-none"
                    >
                      <option value="1st Year Undergraduate">1st Year Undergraduate</option>
                      <option value="2nd Year Undergraduate">2nd Year Undergraduate</option>
                      <option value="3rd Year Undergraduate">3rd Year Undergraduate</option>
                      <option value="Final Year Undergraduate">Final Year Undergraduate</option>
                      <option value="Postgraduate Student">Postgraduate Student</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#15172A]">
                    Primary Areas of Interest
                  </span>
                  <select
                    value={formData.interests}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, interests: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] focus:border-[#6D4AFF] focus:outline-none"
                  >
                    <option value="Technical Workshops & Hackathons">
                      Technical Workshops &amp; Hackathons
                    </option>
                    <option value="Communication & Leadership Programs">
                      Communication &amp; Leadership Programs
                    </option>
                    <option value="Project Collaboration & Coding">
                      Project Collaboration &amp; Coding
                    </option>
                    <option value="Volunteering & Campus Chapters">
                      Volunteering &amp; Campus Chapters
                    </option>
                    <option value="Career Guidance & Networking">
                      Career Guidance &amp; Networking
                    </option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#15172A]">
                    What would you like to learn or contribute? *
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={formData.motivation}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, motivation: e.target.value }))
                    }
                    placeholder="Share your interests, skills you want to build, or how you'd like to collaborate..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] placeholder-[#717591] focus:border-[#6D4AFF] focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="self-start inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] disabled:opacity-60 transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Become a Member</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
    </>
  );
};
