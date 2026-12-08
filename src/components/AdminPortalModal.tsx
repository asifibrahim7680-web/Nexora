import React, { useEffect, useState } from 'react';
import { Calendar, Loader2, Lock, Mail, RefreshCw, Users, X } from 'lucide-react';

interface MembershipRecord {
  id: string;
  fullName: string;
  email: string;
  collegeName: string;
  yearOfStudy: string;
  interests: string;
  motivation: string;
  status: string;
  createdAt: string;
}

interface RegistrationRecord {
  id: string;
  eventTitle: string;
  fullName: string;
  email: string;
  collegeName: string;
  notes: string;
  status: string;
  createdAt: string;
}

interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  collegeOrOrg: string;
  enquiryType: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [token, setToken] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'loading' | 'env' | 'claimed' | 'unclaimed'>(
    'loading'
  );
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const [activeTab, setActiveTab] = useState<'memberships' | 'registrations' | 'enquiries'>(
    'memberships'
  );
  const [memberships, setMemberships] = useState<MembershipRecord[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || token) return;
    let cancelled = false;
    setAuthMode('loading');
    fetch('/api/admin/status')
      .then((res) => res.json())
      .then((data: { mode?: 'env' | 'claimed' | 'unclaimed' }) => {
        if (!cancelled) setAuthMode(data.mode || 'claimed');
      })
      .catch(() => {
        if (!cancelled) setAuthMode('claimed');
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, token]);

  const fetchSubmissions = async (authToken: string) => {
    setIsLoadingData(true);
    setDataError(null);
    try {
      const response = await fetch('/api/admin/submissions', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (response.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      const data = (await response.json()) as {
        memberships?: MembershipRecord[];
        registrations?: RegistrationRecord[];
        enquiries?: EnquiryRecord[];
        error?: string;
      };
      if (!response.ok) {
        throw new Error(data.error || 'Failed to load community submissions.');
      }
      setMemberships(data.memberships || []);
      setRegistrations(data.registrations || []);
      setEnquiries(data.enquiries || []);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Unable to fetch records.');
    } finally {
      setIsLoadingData(false);
    }
  };

  const handleAuthSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);
    setIsAuthenticating(true);
    const endpoint = authMode === 'unclaimed' ? '/api/admin/claim' : '/api/admin/login';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const result = (await response.json()) as { token?: string; error?: string };
      if (!response.ok || !result.token) {
        throw new Error(result.error || 'Authentication failed.');
      }
      setToken(result.token);
      setPasscode('');
      await fetchSubmissions(result.token);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to authenticate.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#15172A]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-2xl bg-white border border-[#E5E3F4] p-6 sm:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-bold uppercase tracking-wider text-[#6D4AFF]">
              Nexora Organizer Portal
            </span>
            <h3
              id="admin-portal-title"
              className="font-headline text-2xl font-bold text-[#15172A]"
            >
              Community Submissions
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close portal"
            className="w-10 h-10 rounded-lg bg-[#F7F6FF] border border-[#E5E3F4] flex items-center justify-center text-[#4E526E] hover:text-[#15172A] shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {!token ? (
          <form
            onSubmit={handleAuthSubmit}
            className="p-6 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-4 max-w-md"
          >
            <div className="flex items-center gap-2.5 text-[#15172A]">
              <Lock className="w-4 h-4 text-[#6D4AFF]" aria-hidden="true" />
              <h4 className="font-headline text-base font-bold">
                {authMode === 'unclaimed'
                  ? 'First-Run Organizer Setup'
                  : 'Organizer Sign In'}
              </h4>
            </div>
            <p className="font-body text-sm text-[#4E526E]">
              {authMode === 'unclaimed'
                ? 'Set an organizer passcode (8+ characters) to view stored student memberships, event registrations, and community enquiries.'
                : 'Enter your organizer passcode to view stored community submissions.'}
            </p>

            {authError && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-[#FFF2EF] border border-[#FF795C]/40 text-xs font-label text-[#B43B21]"
              >
                {authError}
              </div>
            )}

            <input
              type="password"
              required
              minLength={authMode === 'unclaimed' ? 8 : 1}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder={
                authMode === 'unclaimed'
                  ? 'Choose 8+ character passcode'
                  : 'Enter organizer passcode'
              }
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E5E3F4] text-sm text-[#15172A]"
            />

            <button
              type="submit"
              disabled={isAuthenticating || authMode === 'loading'}
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold hover:bg-[#5535E0] disabled:opacity-60"
            >
              {isAuthenticating && (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              )}
              <span>
                {authMode === 'unclaimed' ? 'Claim Organizer Access' : 'Sign In'}
              </span>
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4]">
                <button
                  type="button"
                  onClick={() => setActiveTab('memberships')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-label text-xs font-semibold transition-colors ${
                    activeTab === 'memberships'
                      ? 'bg-[#6D4AFF] text-white'
                      : 'text-[#4E526E] hover:text-[#15172A]'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="tabular-nums">Memberships ({memberships.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('registrations')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-label text-xs font-semibold transition-colors ${
                    activeTab === 'registrations'
                      ? 'bg-[#6D4AFF] text-white'
                      : 'text-[#4E526E] hover:text-[#15172A]'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="tabular-nums">Events ({registrations.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-label text-xs font-semibold transition-colors ${
                    activeTab === 'enquiries'
                      ? 'bg-[#6D4AFF] text-white'
                      : 'text-[#4E526E] hover:text-[#15172A]'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="tabular-nums">Enquiries ({enquiries.length})</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fetchSubmissions(token)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F7F6FF] border border-[#E5E3F4] text-xs font-label font-semibold text-[#15172A]"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={() => setToken(null)}
                  className="px-3.5 py-2 rounded-lg bg-[#F7F6FF] border border-[#E5E3F4] text-xs font-label font-semibold text-[#4E526E]"
                >
                  Sign Out
                </button>
              </div>
            </div>

            {dataError && (
              <div className="p-3.5 rounded-lg bg-[#FFF2EF] border border-[#FF795C]/40 text-sm text-[#B43B21]">
                {dataError}
              </div>
            )}

            {isLoadingData ? (
              <div className="py-10 flex items-center justify-center gap-2 text-sm text-[#4E526E]">
                <Loader2 className="w-4 h-4 animate-spin text-[#6D4AFF]" aria-hidden="true" />
                <span>Loading submissions...</span>
              </div>
            ) : activeTab === 'memberships' ? (
              memberships.length === 0 ? (
                <div className="p-8 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-center text-sm text-[#4E526E]">
                  No student membership submissions yet.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {memberships.map((m) => (
                    <div
                      key={m.id}
                      className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs font-label">
                        <span className="font-mono font-semibold text-[#6D4AFF]">
                          {m.id}
                        </span>
                        <span className="font-bold text-[#15172A]">{m.fullName}</span>
                        <span className="text-[#4E526E]">
                          · {m.collegeName} · {m.yearOfStudy}
                        </span>
                      </div>
                      <div className="text-xs text-[#717591]">
                        {m.email} · {m.interests}
                      </div>
                      <p className="text-sm text-[#15172A]">{m.motivation}</p>
                    </div>
                  ))}
                </div>
              )
            ) : activeTab === 'registrations' ? (
              registrations.length === 0 ? (
                <div className="p-8 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-center text-sm text-[#4E526E]">
                  No event registrations yet.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {registrations.map((r) => (
                    <div
                      key={r.id}
                      className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs font-label">
                        <span className="font-mono font-semibold text-[#6D4AFF]">
                          {r.id}
                        </span>
                        <span className="font-bold text-[#15172A]">{r.fullName}</span>
                        <span className="text-[#4E526E]">· {r.collegeName}</span>
                      </div>
                      <div className="text-xs font-semibold text-[#2563EB]">
                        {r.eventTitle}
                      </div>
                      <div className="text-xs text-[#717591]">{r.email}</div>
                      {r.notes && <p className="text-sm text-[#15172A]">{r.notes}</p>}
                    </div>
                  ))}
                </div>
              )
            ) : enquiries.length === 0 ? (
              <div className="p-8 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] text-center text-sm text-[#4E526E]">
                No community enquiries yet.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {enquiries.map((e) => (
                  <div
                    key={e.id}
                    className="p-4 rounded-xl bg-[#F7F6FF] border border-[#E5E3F4] flex flex-col gap-1.5"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-label">
                      <span className="font-mono font-semibold text-[#6D4AFF]">
                        {e.id}
                      </span>
                      <span className="font-bold text-[#15172A]">{e.fullName}</span>
                      <span className="text-[#2563EB] font-semibold">
                        · {e.enquiryType}
                      </span>
                      {e.collegeOrOrg && (
                        <span className="text-[#4E526E]">· {e.collegeOrOrg}</span>
                      )}
                    </div>
                    <div className="text-xs text-[#717591]">
                      {e.email} · {e.subject}
                    </div>
                    <p className="text-sm text-[#15172A]">{e.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
