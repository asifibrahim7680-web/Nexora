import { createClient, type SupabaseClient } from '@supabase/supabase-js';

declare global {
  interface Window {
    __NEXORA_PUBLIC_ENV__?: {
      supabaseUrl?: string;
      supabasePublishableKey?: string;
    };
  }
}

const runtimeEnv =
  typeof window !== 'undefined' ? window.__NEXORA_PUBLIC_ENV__ : undefined;

const urlCandidates = [
  (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '',
  (import.meta.env.NEXT_PUBLIC_SUPABASE_URL as string | undefined)?.trim() || '',
  (runtimeEnv?.supabaseUrl || '').trim(),
].filter(Boolean);

const isValidHttpUrl = (value: string) => /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(value);

const rawUrl = urlCandidates.find(isValidHttpUrl) || '';
export const hasInvalidSupabaseUrl = urlCandidates.length > 0 && rawUrl.length === 0;

const rawKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ||
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY as string | undefined)?.trim() ||
  (import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string | undefined)?.trim() ||
  (import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string | undefined)?.trim() ||
  (runtimeEnv?.supabasePublishableKey || '').trim() ||
  '';

export const isSupabaseConfigured = Boolean(rawUrl.length > 0 && rawKey.length > 0);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(rawUrl, rawKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  collegeName: string;
  yearOfStudy: string;
  interests: string;
  motivation: string;
  role: 'member' | 'organizer';
  updatedAt?: string;
}

export interface UserMembershipRecord {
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

export interface UserEventRegistrationRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  collegeName: string;
  notes: string;
  status: string;
  createdAt: string;
}

function generateClientRecordId(prefix: string): string {
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  return `${prefix}-${stamp}-${hex}`;
}

export async function fetchUserProfile(userId: string): Promise<UserProfile | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select(
      'id, full_name, email, college_name, year_of_study, interests, motivation, role, updated_at'
    )
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message || 'Unable to load your profile.');
  }
  if (!data) return null;

  return {
    id: data.id,
    fullName: data.full_name || '',
    email: data.email || '',
    collegeName: data.college_name || '',
    yearOfStudy: data.year_of_study || '1st Year Undergraduate',
    interests: data.interests || 'Technical Workshops & Hackathons',
    motivation: data.motivation || '',
    role: data.role === 'organizer' ? 'organizer' : 'member',
    updatedAt: data.updated_at || undefined,
  };
}

export async function upsertUserProfile(profile: {
  id: string;
  fullName: string;
  email: string;
  collegeName: string;
  yearOfStudy: string;
  interests: string;
  motivation: string;
}): Promise<UserProfile> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from('profiles')
    .upsert(
      {
        id: profile.id,
        full_name: profile.fullName.trim(),
        email: profile.email.trim(),
        college_name: profile.collegeName.trim(),
        year_of_study: profile.yearOfStudy,
        interests: profile.interests,
        motivation: profile.motivation.trim(),
        updated_at: now,
      },
      { onConflict: 'id' }
    )
    .select(
      'id, full_name, email, college_name, year_of_study, interests, motivation, role, updated_at'
    )
    .single();

  if (error || !data) {
    throw new Error(error?.message || 'Unable to save profile details.');
  }

  return {
    id: data.id,
    fullName: data.full_name || '',
    email: data.email || '',
    collegeName: data.college_name || '',
    yearOfStudy: data.year_of_study || '1st Year Undergraduate',
    interests: data.interests || 'Technical Workshops & Hackathons',
    motivation: data.motivation || '',
    role: data.role === 'organizer' ? 'organizer' : 'member',
    updatedAt: data.updated_at || undefined,
  };
}

export async function fetchUserMemberships(
  userId: string
): Promise<UserMembershipRecord[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('student_memberships')
    .select(
      'id, full_name, email, college_name, year_of_study, interests, motivation, status, created_at'
    )
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Unable to load membership history.');
  }

  return (data || []).map((row) => ({
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    collegeName: row.college_name,
    yearOfStudy: row.year_of_study,
    interests: row.interests,
    motivation: row.motivation,
    status: row.status,
    createdAt: row.created_at,
  }));
}

export async function fetchUserEventRegistrations(
  userId: string
): Promise<UserEventRegistrationRecord[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('event_registrations')
    .select(
      'id, event_id, event_title, full_name, email, college_name, notes, status, created_at'
    )
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Unable to load event registrations.');
  }

  return (data || []).map((row) => ({
    id: row.id,
    eventId: row.event_id,
    eventTitle: row.event_title,
    fullName: row.full_name,
    email: row.email,
    collegeName: row.college_name,
    notes: row.notes || '',
    status: row.status,
    createdAt: row.created_at,
  }));
}

export async function submitMembershipRecord(
  payload: {
    fullName: string;
    email: string;
    collegeName: string;
    yearOfStudy: string;
    interests: string;
    motivation: string;
  },
  userId?: string | null
): Promise<{ id: string }> {
  if (supabase) {
    const id = generateClientRecordId('MEM');
    const { error } = await supabase.from('student_memberships').insert({
      id,
      user_id: userId ?? null,
      full_name: payload.fullName.trim(),
      email: payload.email.trim(),
      college_name: payload.collegeName.trim(),
      year_of_study: payload.yearOfStudy,
      interests: payload.interests,
      motivation: payload.motivation.trim(),
      status: 'pending',
    });

    if (error) {
      throw new Error(error.message || 'Unable to submit membership request.');
    }
    return { id };
  }

  const response = await fetch('/api/memberships', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = (await response.json()) as { id?: string; error?: string };
  if (!response.ok || !result.id) {
    throw new Error(result.error || 'Unable to submit membership request.');
  }
  return { id: result.id };
}

export async function submitEventRegistrationRecord(
  payload: {
    eventId: string;
    eventTitle: string;
    fullName: string;
    email: string;
    collegeName: string;
    notes: string;
  },
  userId?: string | null
): Promise<{ id: string }> {
  if (supabase) {
    const id = generateClientRecordId('EVT');
    const { error } = await supabase.from('event_registrations').insert({
      id,
      user_id: userId ?? null,
      event_id: payload.eventId,
      event_title: payload.eventTitle,
      full_name: payload.fullName.trim(),
      email: payload.email.trim(),
      college_name: payload.collegeName.trim(),
      notes: payload.notes.trim(),
      status: 'registered',
    });

    if (error) {
      throw new Error(error.message || 'Could not record registration.');
    }
    return { id };
  }

  const response = await fetch('/api/events/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = (await response.json()) as { id?: string; error?: string };
  if (!response.ok || !result.id) {
    throw new Error(result.error || 'Could not record registration.');
  }
  return { id: result.id };
}

export async function submitCommunityEnquiryRecord(
  payload: {
    fullName: string;
    email: string;
    collegeOrOrg: string;
    enquiryType: string;
    subject: string;
    message: string;
  },
  userId?: string | null
): Promise<{ id: string }> {
  if (supabase) {
    const id = generateClientRecordId('ENQ');
    const { error } = await supabase.from('community_enquiries').insert({
      id,
      user_id: userId ?? null,
      full_name: payload.fullName.trim(),
      email: payload.email.trim(),
      college_or_org: payload.collegeOrOrg.trim(),
      enquiry_type: payload.enquiryType,
      subject: payload.subject.trim() || payload.enquiryType,
      message: payload.message.trim(),
      status: 'new',
    });

    if (error) {
      throw new Error(error.message || 'Could not send enquiry.');
    }
    return { id };
  }

  const response = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = (await response.json()) as { id?: string; error?: string };
  if (!response.ok || !result.id) {
    throw new Error(result.error || 'Could not send message.');
  }
  return { id: result.id };
}
