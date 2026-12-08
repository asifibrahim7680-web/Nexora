import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

dotenv.config();

const serverSupabaseUrl =
  [
    process.env.SUPABASE_URL,
    process.env.VITE_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_URL,
  ]
    .map((val) => (val || '').trim())
    .find((val) => /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(val)) || '';
const rawServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const isPublishableKeyInServiceSlot = rawServiceKey.startsWith('sb_publishable_');
if (isPublishableKeyInServiceSlot) {
  console.warn(
    'SUPABASE_SERVICE_ROLE_KEY is set to a publishable key; falling back to local SQLite for Organizer Portal until a Supabase secret/service_role key is provided.'
  );
}
const serverSupabaseServiceKey = isPublishableKeyInServiceSlot ? '' : rawServiceKey;
const supabaseAdmin: SupabaseClient | null =
  serverSupabaseUrl.length > 0 && serverSupabaseServiceKey.length > 0
    ? createClient(serverSupabaseUrl, serverSupabaseServiceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const TOKEN_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const preferredDataDir = path.resolve(__dirname, 'data');
let DATA_DIR = preferredDataDir;
try {
  if (!fs.existsSync(preferredDataDir)) {
    fs.mkdirSync(preferredDataDir, { recursive: true });
  }
  fs.accessSync(preferredDataDir, fs.constants.W_OK);
} catch {
  DATA_DIR = path.join(os.tmpdir(), 'nexora-community-data');
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

const DB_PATH = path.resolve(DATA_DIR, 'nexora-community.db');
const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS student_memberships (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    college_name TEXT NOT NULL,
    year_of_study TEXT NOT NULL,
    interests TEXT NOT NULL,
    motivation TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS event_registrations (
    id TEXT PRIMARY KEY,
    event_id TEXT NOT NULL,
    event_title TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    college_name TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'registered',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS community_enquiries (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    college_or_org TEXT NOT NULL DEFAULT '',
    enquiry_type TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_credentials (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    passcode_hash TEXT NOT NULL,
    salt TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

const ALLOWED_ENQUIRY_TYPES = new Set([
  'Student Enquiry',
  'Partnership Enquiry',
  'College Collaboration',
  'Start a Chapter',
  'Program Application',
]);

const ALLOWED_STATUSES = new Map<string, Set<string>>([
  ['memberships', new Set(['pending', 'reviewed', 'approved', 'archived'])],
  ['registrations', new Set(['registered', 'reviewed', 'approved', 'archived'])],
  ['enquiries', new Set(['new', 'reviewed', 'approved', 'archived'])],
]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function generateRecordId(prefix: string): string {
  const shortHex = crypto.randomBytes(3).toString('hex').toUpperCase();
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  return `${prefix}-${stamp}-${shortHex}`;
}

function hashPasscodeScrypt(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function timingSafeStringMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

interface TokenPayload {
  role: 'admin';
  exp: number;
}

function signAdminToken(): string {
  const payload: TokenPayload = {
    role: 'admin',
    exp: Date.now() + 1000 * 60 * 60 * 8,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return false;

  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encoded)
    .digest('base64url');

  const bufA = Buffer.from(providedSig, 'utf8');
  const bufB = Buffer.from(expectedSig, 'utf8');
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Invalid or expired session token.' });
    return;
  }
  next();
}

function getAdminAuthMode(): 'env' | 'claimed' | 'unclaimed' {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass && envPass.length > 0) {
    return 'env';
  }
  const row = db
    .prepare('SELECT id FROM admin_credentials WHERE id = 1')
    .get() as { id: number } | undefined;
  return row ? 'claimed' : 'unclaimed';
}

const app = express();
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'nexora-community-api' });
});

app.post('/api/memberships', async (req, res) => {
  try {
    const body = req.body as Record<string, unknown>;
    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const collegeName = sanitizeText(body.collegeName, 160);
    const yearOfStudy = sanitizeText(body.yearOfStudy, 60);
    const interests = sanitizeText(body.interests, 240);
    const motivation = sanitizeText(body.motivation, 2000);

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (collegeName.length < 2) {
      res.status(400).json({ error: 'Please enter your college or university name.' });
      return;
    }
    if (motivation.length < 15) {
      res.status(400).json({
        error: 'Please share a short note about what you hope to learn or contribute (min 15 chars).',
      });
      return;
    }

    const id = generateRecordId('MEM');
    const createdAt = new Date().toISOString();

    if (supabaseAdmin) {
      try {
        const { error } = await supabaseAdmin.from('student_memberships').insert({
          id,
          full_name: fullName,
          email,
          college_name: collegeName,
          year_of_study: yearOfStudy || 'Undergraduate',
          interests: interests || 'General Community',
          motivation,
          status: 'pending',
          created_at: createdAt,
        });
        if (error) throw new Error(error.message);
        res.status(201).json({
          id,
          status: 'pending',
          createdAt,
          message: 'Welcome to Nexora! Your membership request has been recorded.',
        });
        return;
      } catch (err) {
        console.error('Supabase membership insert failed:', err);
        res.status(500).json({ error: 'Unable to submit membership right now. Please try again.' });
        return;
      }
    }

    db.prepare(
      `INSERT INTO student_memberships
        (id, full_name, email, college_name, year_of_study, interests, motivation, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?)`
    ).run(
      id,
      fullName,
      email,
      collegeName,
      yearOfStudy || 'Undergraduate',
      interests || 'General Community',
      motivation,
      createdAt
    );

    res.status(201).json({
      id,
      status: 'pending',
      createdAt,
      message: 'Welcome to Nexora! Your membership request has been recorded.',
    });
  } catch (err) {
    console.error('Failed to save membership:', err);
    res.status(500).json({ error: 'Unable to submit membership right now. Please try again.' });
  }
});

app.post('/api/events/register', async (req, res) => {
  try {
    const body = req.body as Record<string, unknown>;
    const eventId = sanitizeText(body.eventId, 80);
    const eventTitle = sanitizeText(body.eventTitle, 160);
    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const collegeName = sanitizeText(body.collegeName, 160);
    const notes = sanitizeText(body.notes, 1000);

    if (!eventId || !eventTitle) {
      res.status(400).json({ error: 'Event details are required.' });
      return;
    }
    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (collegeName.length < 2) {
      res.status(400).json({ error: 'Please enter your college or university name.' });
      return;
    }

    const id = generateRecordId('EVT');
    const createdAt = new Date().toISOString();

    if (supabaseAdmin) {
      try {
        const { error } = await supabaseAdmin.from('event_registrations').insert({
          id,
          event_id: eventId,
          event_title: eventTitle,
          full_name: fullName,
          email,
          college_name: collegeName,
          notes,
          status: 'registered',
          created_at: createdAt,
        });
        if (error) throw new Error(error.message);
        res.status(201).json({
          id,
          status: 'registered',
          createdAt,
          message: 'Sample event registration recorded.',
        });
        return;
      } catch (err) {
        console.error('Supabase event registration failed:', err);
        res.status(500).json({ error: 'Unable to record registration right now.' });
        return;
      }
    }

    db.prepare(
      `INSERT INTO event_registrations
        (id, event_id, event_title, full_name, email, college_name, notes, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'registered', ?)`
    ).run(id, eventId, eventTitle, fullName, email, collegeName, notes, createdAt);

    res.status(201).json({
      id,
      status: 'registered',
      createdAt,
      message: 'Sample event registration recorded.',
    });
  } catch (err) {
    console.error('Failed to save event registration:', err);
    res.status(500).json({ error: 'Unable to record registration right now.' });
  }
});

app.post('/api/enquiries', async (req, res) => {
  try {
    const body = req.body as Record<string, unknown>;
    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const collegeOrOrg = sanitizeText(body.collegeOrOrg, 160);
    const enquiryType = sanitizeText(body.enquiryType, 80);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 3000);

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (!ALLOWED_ENQUIRY_TYPES.has(enquiryType)) {
      res.status(400).json({ error: 'Please select a valid enquiry category.' });
      return;
    }
    if (message.length < 15) {
      res.status(400).json({ error: 'Please write a message of at least 15 characters.' });
      return;
    }

    const id = generateRecordId('ENQ');
    const createdAt = new Date().toISOString();

    if (supabaseAdmin) {
      try {
        const { error } = await supabaseAdmin.from('community_enquiries').insert({
          id,
          full_name: fullName,
          email,
          college_or_org: collegeOrOrg,
          enquiry_type: enquiryType,
          subject: subject || enquiryType,
          message,
          status: 'new',
          created_at: createdAt,
        });
        if (error) throw new Error(error.message);
        res.status(201).json({
          id,
          status: 'new',
          createdAt,
          message: 'Your message has been saved for the Nexora organizing team.',
        });
        return;
      } catch (err) {
        console.error('Supabase enquiry insert failed:', err);
        res.status(500).json({ error: 'Unable to send enquiry right now.' });
        return;
      }
    }

    db.prepare(
      `INSERT INTO community_enquiries
        (id, full_name, email, college_or_org, enquiry_type, subject, message, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?)`
    ).run(
      id,
      fullName,
      email,
      collegeOrOrg,
      enquiryType,
      subject || enquiryType,
      message,
      createdAt
    );

    res.status(201).json({
      id,
      status: 'new',
      createdAt,
      message: 'Your message has been saved for the Nexora organizing team.',
    });
  } catch (err) {
    console.error('Failed to save enquiry:', err);
    res.status(500).json({ error: 'Unable to send enquiry right now.' });
  }
});

app.get('/api/admin/status', (_req, res) => {
  const mode = getAdminAuthMode();
  res.json({ configured: mode !== 'unclaimed', mode });
});

app.post('/api/admin/claim', (req, res) => {
  const mode = getAdminAuthMode();
  if (mode !== 'unclaimed') {
    res.status(409).json({ error: 'Organizer access is already configured.' });
    return;
  }
  const body = req.body as Record<string, unknown>;
  const passcode = sanitizeText(body.passcode, 128);
  if (passcode.length < 8) {
    res.status(400).json({ error: 'Choose a passcode of at least 8 characters.' });
    return;
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const passcodeHash = hashPasscodeScrypt(passcode, salt);
  const createdAt = new Date().toISOString();

  const result = db
    .prepare(
      `INSERT OR IGNORE INTO admin_credentials (id, passcode_hash, salt, created_at)
       VALUES (1, ?, ?, ?)`
    )
    .run(passcodeHash, salt, createdAt);

  if (result.changes === 0) {
    res.status(409).json({ error: 'Organizer access was already claimed.' });
    return;
  }
  res.status(201).json({ token: signAdminToken() });
});

app.post('/api/admin/login', (req, res) => {
  const body = req.body as Record<string, unknown>;
  const passcode = sanitizeText(body.passcode, 128);
  if (!passcode) {
    res.status(400).json({ error: 'Passcode is required.' });
    return;
  }
  const mode = getAdminAuthMode();
  if (mode === 'unclaimed') {
    res.status(400).json({ error: 'No passcode configured yet. Claim access first.' });
    return;
  }
  if (mode === 'env') {
    const expected = process.env.ADMIN_PASSCODE?.trim() ?? '';
    if (!timingSafeStringMatch(passcode, expected)) {
      res.status(401).json({ error: 'Invalid passcode.' });
      return;
    }
    res.json({ token: signAdminToken() });
    return;
  }
  const row = db
    .prepare('SELECT passcode_hash, salt FROM admin_credentials WHERE id = 1')
    .get() as { passcode_hash: string; salt: string } | undefined;
  if (!row || !timingSafeStringMatch(hashPasscodeScrypt(passcode, row.salt), row.passcode_hash)) {
    res.status(401).json({ error: 'Invalid passcode.' });
    return;
  }
  res.json({ token: signAdminToken() });
});

app.get('/api/admin/submissions', requireAdminAuth, async (_req, res) => {
  if (supabaseAdmin) {
    try {
      const [memRes, regRes, enqRes] = await Promise.all([
        supabaseAdmin
          .from('student_memberships')
          .select(
            'id, full_name, email, college_name, year_of_study, interests, motivation, status, created_at'
          )
          .order('created_at', { ascending: false })
          .limit(100),
        supabaseAdmin
          .from('event_registrations')
          .select(
            'id, event_id, event_title, full_name, email, college_name, notes, status, created_at'
          )
          .order('created_at', { ascending: false })
          .limit(100),
        supabaseAdmin
          .from('community_enquiries')
          .select(
            'id, full_name, email, college_or_org, enquiry_type, subject, message, status, created_at'
          )
          .order('created_at', { ascending: false })
          .limit(100),
      ]);

      if (memRes.error || regRes.error || enqRes.error) {
        throw new Error(
          memRes.error?.message ||
            regRes.error?.message ||
            enqRes.error?.message ||
            'Failed to load submissions from Supabase.'
        );
      }

      const memberships = (memRes.data || []).map((row) => ({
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

      const registrations = (regRes.data || []).map((row) => ({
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

      const enquiries = (enqRes.data || []).map((row) => ({
        id: row.id,
        fullName: row.full_name,
        email: row.email,
        collegeOrOrg: row.college_or_org || '',
        enquiryType: row.enquiry_type,
        subject: row.subject,
        message: row.message,
        status: row.status,
        createdAt: row.created_at,
      }));

      res.json({ memberships, registrations, enquiries });
      return;
    } catch (err) {
      console.error('Supabase admin fetch failed:', err);
      res.status(500).json({ error: 'Unable to fetch community submissions.' });
      return;
    }
  }

  const memberships = db
    .prepare(
      `SELECT id, full_name AS fullName, email, college_name AS collegeName,
              year_of_study AS yearOfStudy, interests, motivation, status, created_at AS createdAt
       FROM student_memberships ORDER BY created_at DESC LIMIT 100`
    )
    .all();

  const registrations = db
    .prepare(
      `SELECT id, event_id AS eventId, event_title AS eventTitle, full_name AS fullName,
              email, college_name AS collegeName, notes, status, created_at AS createdAt
       FROM event_registrations ORDER BY created_at DESC LIMIT 100`
    )
    .all();

  const enquiries = db
    .prepare(
      `SELECT id, full_name AS fullName, email, college_or_org AS collegeOrOrg,
              enquiry_type AS enquiryType, subject, message, status, created_at AS createdAt
       FROM community_enquiries ORDER BY created_at DESC LIMIT 100`
    )
    .all();

  res.json({ memberships, registrations, enquiries });
});

app.patch('/api/admin/:collection/:id', requireAdminAuth, async (req, res) => {
  const collection = sanitizeText(req.params.collection, 32);
  const id = sanitizeText(req.params.id, 64);
  const status = sanitizeText((req.body as Record<string, unknown>).status, 32);

  const allowed = ALLOWED_STATUSES.get(collection);
  if (!allowed) {
    res.status(400).json({ error: 'Invalid collection.' });
    return;
  }
  if (!allowed.has(status)) {
    res.status(400).json({ error: 'Invalid status value for this collection.' });
    return;
  }

  let table = '';
  if (collection === 'memberships') table = 'student_memberships';
  else if (collection === 'registrations') table = 'event_registrations';
  else if (collection === 'enquiries') table = 'community_enquiries';

  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from(table)
        .update({ status })
        .eq('id', id)
        .select('id');

      if (error) {
        throw new Error(error.message);
      }
      if (!data || data.length === 0) {
        res.status(404).json({ error: 'Record not found.' });
        return;
      }
      res.json({ id, status });
      return;
    } catch (err) {
      console.error('Supabase status update failed:', err);
      res.status(500).json({ error: 'Unable to update record status.' });
      return;
    }
  }

  const result = db.prepare(`UPDATE ${table} SET status = ? WHERE id = ?`).run(status, id);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Record not found.' });
    return;
  }
  res.json({ id, status });
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexPath = path.resolve(distDir, 'index.html');
    const publicSupabaseKey =
      [
        process.env.VITE_SUPABASE_ANON_KEY,
        process.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      ]
        .map((v) => (v || '').trim())
        .find((v) => v.length > 0 && !/^https?:\/\//i.test(v)) || '';
    const serializedPublicEnv = JSON.stringify({
      supabaseUrl: serverSupabaseUrl,
      supabasePublishableKey: publicSupabaseKey,
    }).replace(/</g, '\\u003c');

    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      try {
        const html = fs.readFileSync(distIndexPath, 'utf8');
        const injected = html.replace(
          '</head>',
          `<script>window.__NEXORA_PUBLIC_ENV__=${serializedPublicEnv};</script></head>`
        );
        res.type('html').send(injected);
      } catch (err) {
        console.error('Failed to serve production index.html:', err);
        res.status(500).send('Application build missing. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nexora student community server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
