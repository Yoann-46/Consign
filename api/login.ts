// Vercel Serverless Function — /api/login
//   POST (form: username, password, next) → session cookie, then redirect
//   POST ?logout=1                        → clears the cookie
// A plain HTML form post, so password managers recognise and save the login.
// The cookie format must stay in sync with middleware.ts.
//
// Self-contained on purpose — see api/cron/snapshot-lockers.ts for why.

import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

interface VercelRequest {
  method?: string;
  query: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelResponse {
  statusCode: number;
  setHeader(name: string, value: string): void;
  end(body?: string): void;
}

const COOKIE = 'consign_session';
const MAX_AGE = 90 * 24 * 60 * 60; // 90 jours

const sha = (s: string) => createHash('sha256').update(s).digest();
const same = (a: string, b: string) => timingSafeEqual(sha(a), sha(b));

function redirect(res: VercelResponse, location: string, cookie?: string) {
  if (cookie !== undefined) res.setHeader('Set-Cookie', cookie);
  res.statusCode = 303;
  res.setHeader('Location', location);
  res.end();
}

const sessionCookie = (value: string, maxAge: number) =>
  `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    res.end();
    return;
  }
  if (req.query.logout) {
    redirect(res, '/admin/login', sessionCookie('', 0));
    return;
  }

  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) {
    res.statusCode = 500;
    res.end('Admin auth not configured');
    return;
  }

  const body = (typeof req.body === 'string' ? Object.fromEntries(new URLSearchParams(req.body)) : (req.body ?? {})) as Record<string, unknown>;
  const field = (name: string) => (typeof body[name] === 'string' ? (body[name] as string) : '');
  // Seulement une page du back-office, jamais une adresse externe.
  const next = /^\/admin(?![\w-])[\w\-/?=&.%]*$/.test(field('next')) ? field('next') : '/admin';

  const userOk = same(field('username').trim(), user);
  const passOk = same(field('password'), pass);
  if (!userOk || !passOk) {
    await new Promise((r) => setTimeout(r, 1000)); // freine les essais en série
    redirect(res, `/admin/login?error=1&next=${encodeURIComponent(next)}`);
    return;
  }

  const expiry = String(Date.now() + MAX_AGE * 1000);
  const mac = createHmac('sha256', `${user}\n${pass}`).update(`bo-session:${expiry}`).digest('hex');
  redirect(res, next, sessionCookie(`${expiry}.${mac}`, MAX_AGE));
}
