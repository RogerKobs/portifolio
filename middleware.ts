import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for
  // - /api (API routes)
  // - /_next (Next.js internals)
  // - /content (static files)
  // - /_vercel (Vercel internals)
  // - all files with extensions (e.g. favicon.ico)
  matcher: ['/((?!api|_next|content|_vercel|.*\\..*).*)'],
};
