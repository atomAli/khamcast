import { next } from '@vercel/functions';

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};

const COOKIE = 'khamcast_admin';

export default function middleware(request) {
  const secret = process.env.KHAMCAST_ADMIN_SECRET;
  if (!secret) return new Response('Not Found', { status: 404 });

  const url = new URL(request.url);

  // بک لینک مخفی: /admin/?key=<secret> → کوکی ادمین تنظیم میشود و کلید از URL پاک میشود
  if (url.searchParams.get('key') === secret) {
    const response = new Response(null, {
      status: 302,
      headers: { Location: '/admin/' },
    });
    response.headers.set(
      'Set-Cookie',
      `${COOKIE}=${encodeURIComponent(secret)}; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=604800`
    );
    return response;
  }

  const cookies = request.headers.get('cookie') || '';
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (match && decodeURIComponent(match[1]) === secret) return next();

  return new Response('Not Found', { status: 404 });
}
