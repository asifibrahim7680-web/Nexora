import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Loader2,
  LogOut,
  RefreshCw,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { hasInvalidSupabaseUrl } from '../lib/supabase';

interface MemberAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MemberAuthModal: React.FC<MemberAuthModalProps> = ({ isOpen, onClose }) => {
  const {
    isSupabaseReady,
    user,
    profile,
    memberships,
    eventRegistrations,
    authLoading,
    dataLoading,
    authError,
    signIn,
    signUp,
    signOut,
    saveProfile,
    refreshUserData,
    clearAuthError,
  } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState('1st Year Undergraduate');

  const [formError, setFormError] = useState<string | null>(null);
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [profileForm, setProfileForm] = useState({
    fullName: '',
    collegeName: '',
    yearOfStudy: '1st Year Undergraduate',
    interests: 'Technical Workshops & Hackathons',
    motivation: '',
  });
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (profile) {
      setProfileForm({
        fullName: profile.fullName,
        collegeName: profile.collegeName,
        yearOfStudy: profile.yearOfStudy || '1st Year Undergraduate',
        interests: profile.interests || 'Technical Workshops & Hackathons',
        motivation: profile.motivation,
      });
    }
  }, [profile]);

  if (!isOpen) return null;

  const handleAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);
    clearAuthError();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }

    if (mode === 'signup') {
      if (fullName.trim().length < 2) {
        setFormError('Please enter your full name.');
        return;
      }
      if (collegeName.trim().length < 2) {
        setFormError('Please enter your college or university.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (mode === 'signin') {
        await signIn(email, password);
        setPassword('');
      } else {
        const res = await signUp({
          email,
          password,
          fullName,
          collegeName,
          yearOfStudy,
        });
        setPassword('');
        if (res.needsEmailConfirmation) {
          setFormNotice(
            'Account created. Please check your email inbox to confirm your address, then sign in.'
          );
          setMode('signin');
        }
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setProfileSaved(false);
    if (profileForm.fullName.trim().length < 2) {
      setFormError('Full name must be at least 2 characters.');
      return;
    }

    setIsSavingProfile(true);
    try {
      await saveProfile(profileForm);
      setProfileSaved(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleSignOut = async () => {
    setFormError(null);
    try {
      await signOut();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to sign out.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#15172A]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-auth-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-[#E5E3F4] p-6 sm:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold uppercase tracking-wider text-[#6D4AFF]">
              Nexora Member Account
            </span>
            <h3
              id="member-auth-title"
              className="font-headline text-2xl font-bold text-[#15172A]"
            >
              {user ? 'Your Community Profile & Activity' : 'Sign In or Create Account'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close member modal"
            className="w-10 h-10 rounded-lg bg-[#F7F6FF] border border-[#E5E3F4] flex items-center justify-center text-[#4E526E] hover:text-[#15172A] shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {!isSupabaseReady ? (
          <div className="p-5 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-2">
            <h4 className="font-headline text-base font-bold text-[#15172A]">
              {hasInvalidSupabaseUrl
                ? 'Invalid Supabase Project URL'
                : 'Supabase Environment Setup Needed'}
            </h4>
            <p className="font-body text-sm leading-6 text-[#4E526E]">
              {hasInvalidSupabaseUrl ? (
                <>
                  Your{' '}
                  <span className="font-mono text-xs text-[#15172A]">
                    NEXT_PUBLIC_SUPABASE_URL
                  </span>{' '}
                  /{' '}
                  <span className="font-mono text-xs text-[#15172A]">VITE_SUPABASE_URL</span>{' '}
                  secret does not contain a valid{' '}
                  <span className="font-mono text-xs text-[#15172A]">https://</span> URL (it
                  currently holds a key instead of your Project URL). Update it to your{' '}
                  <span className="font-mono text-xs text-[#15172A]">
                    https://&lt;project-ref&gt;.supabase.co
                  </span>{' '}
                  URL and restart the server.
                </>
              ) : (
                <>
                  Add{' '}
                  <span className="font-mono text-xs text-[#15172A]">
                    NEXT_PUBLIC_SUPABASE_URL
                  </span>{' '}
                  (or{' '}
                  <span className="font-mono text-xs text-[#15172A]">VITE_SUPABASE_URL</span>)
                  and{' '}
                  <span className="font-mono text-xs text-[#15172A]">
                    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                  </span>{' '}
                  (or{' '}
                  <span className="font-mono text-xs text-[#15172A]">
                    VITE_SUPABASE_ANON_KEY
                  </span>
                  ) in your environment secrets to activate member authentication and
                  persistent Supabase storage.
                </>
              )}
            </p>
          </div>
        ) : authLoading ? (
          <div className="py-10 flex items-center justify-center gap-2 text-sm text-[#4E526E]">
            <Loader2 className="w-4 h-4 animate-spin text-[#6D4AFF]" aria-hidden="true" />
            <span>Restoring your session...</span>
          </div>
        ) : !user ? (
          <div className="flex flex-col gap-5">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] self-start"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                onClick={() => {
                  setMode('signin');
                  setFormError(null);
                }}
                className={`px-4 py-2 rounded-lg font-label text-xs sm:text-sm font-semibold transition-colors ${
                  mode === 'signin'
                    ? 'bg-[#6D4AFF] text-white'
                    : 'text-[#4E526E] hover:text-[#15172A]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                onClick={() => {
                  setMode('signup');
                  setFormError(null);
                  setFormNotice(null);
                }}
                className={`px-4 py-2 rounded-lg font-label text-xs sm:text-sm font-semibold transition-colors ${
                  mode === 'signup'
                    ? 'bg-[#6D4AFF] text-white'
                    : 'text-[#4E526E] hover:text-[#15172A]'
                }`}
              >
                Create Account
              </button>
            </div>

            {(formError || authError) && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-[#FFF2EF] border border-[#FF795C]/40 text-sm font-label text-[#B43B21]"
              >
                {formError || authError}
              </div>
            )}

            {formNotice && (
              <div className="p-3.5 rounded-lg bg-[#F7F6FF] border border-[#6D4AFF]/30 text-sm font-body text-[#15172A]">
                {formNotice}
              </div>
            )}

            <form
              onSubmit={handleAuthSubmit}
              noValidate
              className="p-6 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-4"
            >
              {mode === 'signup' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#15172A]">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#15172A]">
                      College / University *
                    </span>
                    <input
                      type="text"
                      required
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      placeholder="Your campus"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                    />
                  </label>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#15172A]">
                    Email Address *
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#15172A]">
                    Password *
                  </span>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                  />
                </label>
              </div>

              {mode === 'signup' && (
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#15172A]">
                    Year of Study
                  </span>
                  <select
                    value={yearOfStudy}
                    onChange={(e) => setYearOfStudy(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                  >
                    <option value="1st Year Undergraduate">1st Year Undergraduate</option>
                    <option value="2nd Year Undergraduate">2nd Year Undergraduate</option>
                    <option value="3rd Year Undergraduate">3rd Year Undergraduate</option>
                    <option value="Final Year Undergraduate">Final Year Undergraduate</option>
                    <option value="Postgraduate Student">Postgraduate Student</option>
                  </select>
                </label>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] disabled:opacity-60"
              >
                {isSubmitting && (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                )}
                <span>{mode === 'signin' ? 'Sign In' : 'Create Student Account'}</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4]">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-5 h-5 text-[#6D4AFF]" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-headline text-sm font-bold text-[#15172A]">
                    {profile?.fullName || user.email}
                  </span>
                  <span className="font-body text-xs text-[#4E526E]">{user.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void refreshUserData()}
                  disabled={dataLoading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E5E3F4] text-xs font-label font-semibold text-[#15172A]"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${dataLoading ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Sync</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E5E3F4] text-xs font-label font-semibold text-[#4E526E] hover:text-[#15172A]"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {(formError || authError) && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-[#FFF2EF] border border-[#FF795C]/40 text-sm font-label text-[#B43B21]"
              >
                {formError || authError}
              </div>
            )}

            <form
              onSubmit={handleProfileSave}
              className="p-5 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-3.5"
            >
              <h4 className="font-headline text-sm font-bold text-[#15172A]">
                Saved Student Profile
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={profileForm.fullName}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, fullName: e.target.value }))
                  }
                  placeholder="Full Name"
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                />
                <input
                  type="text"
                  value={profileForm.collegeName}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, collegeName: e.target.value }))
                  }
                  placeholder="College / University"
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={profileForm.yearOfStudy}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, yearOfStudy: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                >
                  <option value="1st Year Undergraduate">1st Year Undergraduate</option>
                  <option value="2nd Year Undergraduate">2nd Year Undergraduate</option>
                  <option value="3rd Year Undergraduate">3rd Year Undergraduate</option>
                  <option value="Final Year Undergraduate">Final Year Undergraduate</option>
                  <option value="Postgraduate Student">Postgraduate Student</option>
                </select>
                <input
                  type="text"
                  value={profileForm.interests}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, interests: e.target.value }))
                  }
                  placeholder="Primary interests"
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
                />
              </div>
              <textarea
                rows={2}
                value={profileForm.motivation}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, motivation: e.target.value }))
                }
                placeholder="Learning goals or how you want to collaborate"
                className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
              />
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isSavingProfile}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6D4AFF] text-white font-label text-xs font-semibold hover:bg-[#5535E0] disabled:opacity-60"
                >
                  {isSavingProfile && (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  )}
                  <span>Save Profile</span>
                </button>
                {profileSaved && (
                  <span className="inline-flex items-center gap-1 text-xs font-label font-semibold text-[#2563EB]">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Saved to database</span>
                  </span>
                )}
              </div>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-[#E5E3F4] flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs font-headline font-bold text-[#15172A]">
                  <Users className="w-4 h-4 text-[#6D4AFF]" aria-hidden="true" />
                  <span>Membership Records ({memberships.length})</span>
                </div>
                {memberships.length === 0 ? (
                  <p className="text-xs text-[#717591]">
                    No membership applications saved under this account yet.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-1.5">
                    {memberships.map((m) => (
                      <li
                        key={m.id}
                        className="text-xs text-[#4E526E] border-t border-[#E5E3F4] pt-1.5"
                      >
                        <span className="font-mono font-semibold text-[#6D4AFF]">{m.id}</span> ·{' '}
                        <span className="capitalize">{m.status}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E5E3F4] flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs font-headline font-bold text-[#15172A]">
                  <Calendar className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  <span>Event Registrations ({eventRegistrations.length})</span>
                </div>
                {eventRegistrations.length === 0 ? (
                  <p className="text-xs text-[#717591]">
                    No event registrations saved under this account yet.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-1.5">
                    {eventRegistrations.map((ev) => (
                      <li
                        key={ev.id}
                        className="text-xs text-[#4E526E] border-t border-[#E5E3F4] pt-1.5"
                      >
                        <span className="font-semibold text-[#15172A]">
                          {ev.eventTitle}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
