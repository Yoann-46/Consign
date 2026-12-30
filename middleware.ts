// Vercel Edge Middleware — session gate for the back-office.
// Runs on the platform level (independent of Astro), so it protects both
// the /admin pages themselves and the /api/admin/* data endpoints.
// Login: /admin/login posts to /api/login, which sets the session cookie.
// The cookie is "<expiry>.<HMAC>", signed with ADMIN_USER + ADMIN_PASSWORD:
// changing either one signs everybody out. Keep in sync with api/login.ts.

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};

const COOKIE = 'consign_session';

async function sign(expiry: string, user: string, pass: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(`${user}\n${pass}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`bo-session:${expiry}`));
  return Array.from(new Uint8Array(mac), (b) => b.toString(16).padStart(2, '0')).join('');
}

export default async function middleware(request: Request) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;

  if (!user || !pass) {
    return new Response('Admin auth not configured', { status: 500 });
  }

  const url = new URL(request.url);
  if (/^\/admin\/login\/?$/.test(url.pathname)) return;

  const cookie = request.headers
    .get('cookie')
    ?.split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE}=`));
  if (cookie) {
    const [expiry, mac] = cookie.slice(COOKIE.length + 1).split('.');
    if (Number(expiry) > Date.now() && mac === (await sign(expiry, user, pass))) {
      return; // let the request through
    }
  }

  if (url.pathname.startsWith('/api/')) {
    return Response.json({ error: 'Connexion requise' }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  }
  const login = new URL('/admin/login', url);
  login.searchParams.set('next', url.pathname + url.search);
  return new Response(null, { status: 302, headers: { Location: login.toString(), 'Cache-Control': 'no-store' } });
}
