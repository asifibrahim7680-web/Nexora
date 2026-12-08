import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { COMMUNITY_INFO } from '../content/communityData';

interface LegalModalProps {
  documentType: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ documentType, onClose }) => {
  useEffect(() => {
    if (!documentType) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [documentType, onClose]);

  if (!documentType) return null;

  const isPrivacy = documentType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#15172A]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-[#E5E3F4] p-6 sm:p-8 flex flex-col gap-5 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold uppercase tracking-wider text-[#6D4AFF]">
              Community Guidelines
            </span>
            <h3
              id="legal-modal-title"
              className="font-headline text-2xl font-bold text-[#15172A]"
            >
              {isPrivacy ? 'Community Privacy Policy' : 'Code of Conduct & Terms'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-lg bg-[#F7F6FF] border border-[#E5E3F4] flex items-center justify-center text-[#4E526E] hover:text-[#15172A] hover:border-[#6D4AFF] transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {isPrivacy ? (
          <div className="flex flex-col gap-4 font-body text-sm leading-6 text-[#4E526E]">
            <p>
              {COMMUNITY_INFO.name} respects student privacy. Details shared through our
              membership, sample event registration, or enquiry forms (such as your name,
              email, college, and interests) are used strictly to organize student sessions
              and respond to community enquiries.
            </p>
            <p>
              Student contact details are never sold or shared with commercial third parties.
              You may request removal of your details anytime by writing to{' '}
              <span className="font-semibold text-[#15172A]">{COMMUNITY_INFO.email}</span>.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 font-body text-sm leading-6 text-[#4E526E]">
            <p>
              {COMMUNITY_INFO.name} is an inclusive, student-led community. All members,
              coordinators, speakers, and guests are expected to communicate respectfully,
              welcome newcomers across all skill levels, and uphold academic and creative
              integrity during collaborative projects and competitions.
            </p>
            <p>
              Sample events, placeholder team slots, and chapter listings shown on this site
              represent planned community formats until updated by the organizing team.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
