import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { ActivityItem } from '../content/communityData';

interface ActivityModalProps {
  activity: ActivityItem | null;
  onClose: () => void;
  onJoinCommunity: () => void;
}

export const ActivityModal: React.FC<ActivityModalProps> = ({
  activity,
  onClose,
  onJoinCommunity,
}) => {
  useEffect(() => {
    if (!activity) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activity, onClose]);

  if (!activity) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#15172A]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white border border-[#E5E3F4] p-6 sm:p-8 flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-semibold text-[#6D4AFF]">
              Activity {activity.number} · {activity.format}
            </span>
            <h3
              id="activity-modal-title"
              className="font-headline text-2xl font-bold text-[#15172A]"
            >
              {activity.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close activity details"
            className="w-10 h-10 rounded-lg bg-[#F7F6FF] border border-[#E5E3F4] flex items-center justify-center text-[#4E526E] hover:text-[#15172A] shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-[15px] leading-6 text-[#4E526E]">
          {activity.description}
        </p>

        <div className="p-5 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-3">
          <h4 className="font-headline text-sm font-bold text-[#15172A]">
            Benefits for Students
          </h4>
          <ul className="flex flex-col gap-2">
            {activity.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2.5 font-body text-sm text-[#4E526E]"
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

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onJoinCommunity}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] transition-colors"
          >
            <span>Join Nexora to Participate</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
