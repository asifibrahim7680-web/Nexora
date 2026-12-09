import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { COMMUNITY_INFO } from '../content/communityData';
import { submitCommunityEnquiryRecord } from '../lib/supabase';
import { SEO } from './SEO';

interface ContactPageProps {
  preselectedEnquiryType: string;
  preselectedSubject: string;
}

const ENQUIRY_TYPES = [
  'Student Enquiry',
  'Partnership Enquiry',
  'College Collaboration',
  'Start a Chapter',
  'Program Application',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedEnquiryType,
  preselectedSubject,
}) => {
  const { user, profile } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    collegeOrOrg: '',
    enquiryType: preselectedEnquiryType || 'Student Enquiry',
    subject: preselectedSubject || '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    enquiryType: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (profile || user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || profile?.fullName || '',
        email: prev.email || profile?.email || user?.email || '',
        collegeOrOrg: prev.collegeOrOrg || profile?.collegeName || '',
      }));
    }
  }, [profile, user]);

  useEffect(() => {
    if (preselectedEnquiryType) {
      setFormData((prev) => ({
        ...prev,
        enquiryType: preselectedEnquiryType,
        subject: preselectedSubject || prev.subject,
      }));
      setSubmittedRecord(null);
    }
  }, [preselectedEnquiryType, preselectedSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMMUNITY_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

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
    if (formData.message.trim().length < 15) {
      setSubmitError('Please write a message of at least 15 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitCommunityEnquiryRecord(formData, user?.id);
      setSubmittedRecord({ id: result.id, enquiryType: formData.enquiryType });
      setFormData((prev) => ({
        ...prev,
        fullName: '',
        email: '',
        collegeOrOrg: '',
        subject: '',
        message: '',
      }));
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to send enquiry right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact Nexora — Get in Touch with Our Student Community"
        description="Reach out to Nexora for student enquiries, college collaboration ideas, partnerships, program interest, or requests to start a campus chapter. Connect with our organizing team today."
        pathname="/contact"
        ogImage="/assets/uploads/logo.png"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Nexora',
          url: 'https://nexora-community-0308.vercel.app/contact',
          logo: 'https://nexora-community-0308.vercel.app/assets/uploads/logo.png',
          founder: {
            '@type': 'Person',
            name: 'Aafreen Taj',
            jobTitle: 'Founder',
            url: 'https://www.linkedin.com/in/aafreen-taj-n-322a5a380',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '',
            email: 'hello@nexora.community',
            contactType: 'customer service',
            availableLanguage: ['English'],
          },
          sameAs: [
            'https://www.instagram.com',
            'https://www.linkedin.com',
            'https://github.com',
          ],
          description: 'Reach out to Nexora for student enquiries, college collaboration ideas, partnerships, program interest, or requests to start a campus chapter.',
        }}
      />
      <section className="py-16 lg:py-20 bg-white border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#6D4AFF]">
              Get in Touch
            </span>
            <h2 className="font-headline text-[28px] md:text-[34px] leading-[1.2] font-bold text-[#15172A]">
              Let&apos;s Build a Stronger Student Community Together.
            </h2>
            <p className="font-body text-[15px] leading-6 text-[#4E526E]">
              Reach out for student questions, inter-college collaborations, speaker
              sessions, community partnerships, or starting a campus chapter.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-1">
              <span className="font-headline text-sm font-bold text-[#15172A]">
                Student Enquiries
              </span>
              <span className="font-body text-xs text-[#4E526E]">
                Questions about membership, workshops, hackathons, or volunteering.
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-1">
              <span className="font-headline text-sm font-bold text-[#15172A]">
                College Collaboration &amp; Partnerships
              </span>
              <span className="font-body text-xs text-[#4E526E]">
                Co-hosting campus sessions, student clubs, speakers, or chapter launches.
              </span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-4 h-4 text-[#6D4AFF] shrink-0" aria-hidden="true" />
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-xs text-[#717591]">
                    Community Email (Placeholder)
                  </span>
                  <a
                    href={`mailto:${COMMUNITY_INFO.email}`}
                    className="font-body text-sm font-semibold text-[#15172A] truncate hover:text-[#6D4AFF]"
                  >
                    {COMMUNITY_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E5E3F4] text-xs font-label font-semibold text-[#4E526E] hover:text-[#6D4AFF] shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#FF795C] shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-label text-xs text-[#717591]">Reach</span>
                <span className="font-body text-sm font-semibold text-[#15172A]">
                  {COMMUNITY_INFO.location}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={COMMUNITY_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E5E3F4] text-xs font-label font-semibold text-[#4E526E] hover:text-[#D94F32] hover:border-[#FF795C] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={COMMUNITY_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E5E3F4] text-xs font-label font-semibold text-[#4E526E] hover:text-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={COMMUNITY_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E5E3F4] text-xs font-label font-semibold text-[#4E526E] hover:text-[#6D4AFF] hover:border-[#6D4AFF] transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#F7F6FF] border border-[#E5E3F4]">
          {submittedRecord ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <CheckCircle2 className="w-10 h-10 text-[#6D4AFF]" aria-hidden="true" />
              <h3 className="font-headline text-2xl font-bold text-[#15172A]">
                Enquiry Received
              </h3>
              <p className="font-body text-[15px] leading-6 text-[#4E526E]">
                Thank you for reaching out to {COMMUNITY_INFO.name}. Your{' '}
                <span className="font-semibold text-[#15172A]">
                  {submittedRecord.enquiryType}
                </span>{' '}
                has been saved for the organizing team.
              </p>
              <div className="px-4 py-2.5 rounded-lg bg-white border border-[#E5E3F4] font-mono text-xs text-[#15172A]">
                Reference ID: <span className="font-semibold">{submittedRecord.id}</span>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="px-5 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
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
                    placeholder="Your name"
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
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] placeholder-[#717591] focus:border-[#6D4AFF] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#15172A]">
                    Enquiry Type *
                  </span>
                  <select
                    value={formData.enquiryType}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, enquiryType: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] focus:border-[#6D4AFF] focus:outline-none"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#15172A]">
                    College / Organization
                  </span>
                  <input
                    type="text"
                    value={formData.collegeOrOrg}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, collegeOrOrg: e.target.value }))
                    }
                    placeholder="College club or organization"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] placeholder-[#717591] focus:border-[#6D4AFF] focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-[#15172A]">
                  Subject
                </span>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="How would you like to collaborate?"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A] placeholder-[#717591] focus:border-[#6D4AFF] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-[#15172A]">
                  Message *
                </span>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share details about your question, college collaboration idea, or chapter interest..."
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
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
    </>
  );
};
