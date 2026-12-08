import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Loader2, MapPin, Users, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CommunityEvent } from '../content/communityData';
import { submitEventRegistrationRecord } from '../lib/supabase';
import { ResilientImage } from './ResilientImage';

interface EventModalProps {
  event: CommunityEvent | null;
  onClose: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
  const { user, profile, eventRegistrations, refreshUserData } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registeredId, setRegisteredId] = useState<string | null>(null);

  useEffect(() => {
    if (!event) return;
    const existing = eventRegistrations.find((r) => r.eventId === event.id);
    setRegisteredId(existing?.id || null);
    setError(null);
    setFullName(profile?.fullName || '');
    setEmail(profile?.email || user?.email || '');
    setCollegeName(profile?.collegeName || '');
  }, [event, eventRegistrations, profile, user]);

  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (collegeName.trim().length < 2) {
      setError('Please enter your college or university.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitEventRegistrationRecord(
        {
          eventId: event.id,
          eventTitle: event.title,
          fullName,
          email,
          collegeName,
          notes,
        },
        user?.id
      );
      if (user) {
        await refreshUserData();
      }
      setRegisteredId(result.id);
      setNotes('');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to register right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#15172A]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-[#E5E3F4] overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border-b border-[#E5E3F4]">
          <ResilientImage
            src={event.image}
            alt={event.imageAlt}
            fallbackLabel={event.title}
            className="w-full h-52 object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-white/90 border border-[#E5E3F4] flex items-center justify-center text-[#15172A]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-label">
              <span className="font-bold text-[#6D4AFF]">{event.category}</span>
              <span aria-hidden="true" className="text-[#717591]">
                ·
              </span>
              <span className="font-semibold text-[#D94F32]">{event.timeline}</span>
              <span aria-hidden="true" className="text-[#717591]">
                ·
              </span>
              <span className="text-[#717591]">{event.sampleLabel}</span>
            </div>
            <h3
              id="event-modal-title"
              className="font-headline text-2xl font-bold text-[#15172A]"
            >
              {event.title}
            </h3>
          </div>

          <p className="font-body text-sm leading-6 text-[#4E526E]">{event.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-xs font-label text-[#4E526E]">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#6D4AFF] shrink-0" aria-hidden="true" />
              <span>{event.dateLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
              <span>{event.mode}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#FF795C] shrink-0" aria-hidden="true" />
              <span>{event.whoCanJoin}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-headline text-sm font-bold text-[#15172A]">
              Sample Session Outline
            </h4>
            <ul className="list-disc list-inside flex flex-col gap-1 text-sm text-[#4E526E]">
              {event.agenda.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>

          {event.timeline === 'Upcoming' && (
            <div className="p-5 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4]">
              {registeredId ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[#6D4AFF] font-headline font-bold">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Registration Recorded!</span>
                  </div>
                  <p className="font-body text-sm text-[#4E526E]">
                    Your interest for this sample event has been saved. Reference ID:{' '}
                    <span className="font-mono font-semibold text-[#15172A]">
                      {registeredId}
                    </span>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegister} noValidate className="flex flex-col gap-3.5">
                  <h4 className="font-headline text-base font-bold text-[#15172A]">
                    Register Interest (Sample Event)
                  </h4>

                  {error && (
                    <div className="p-2.5 rounded-lg bg-[#FFF2EF] border border-[#FF795C]/40 text-xs text-[#B43B21]">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      placeholder="College / University *"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                    />
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Questions or topics (optional)"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] disabled:opacity-60"
                  >
                    {isSubmitting && (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    )}
                    <span>Confirm Registration</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
