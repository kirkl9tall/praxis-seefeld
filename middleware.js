import { NextResponse } from 'next/server';

const GONE_PATTERNS = [
  /^\/810(\/.*)?$/i,
  /^\/pages\/\d+(\/.*)?$/i,
  /^\/author(\/.*)?$/i,
  /^\/gallery-item(-type)?(\/.*)?$/i,
  /^\/category(\/.*)?$/i,
  /^\/doctor\/.*(guicciardini|muhamad)(\/.*)?$/i,
  /^\/hausaerzte-zuerich-seefeld\/.*columns-doctors(\/.*)?$/i,
  /^\/news\/?$/i,
  /^\/euigkeiten-hausarztpraxis-zuerich-seefeld(\/.*)?$/i,
  /^\/Nuovo-Sito-Web(\/.*)?$/i,
  /^\/index\.php$/i,
  /^\/feed(\/.*)?$/i,
  /^\/comments\/feed(\/.*)?$/i,
  /^\/wp-(content|admin|includes|json)(\/.*)?$/i,
  /^\/wp-.*\.php$/i,
  /^\/xmlrpc\.php$/i,
];

/* Permanent redirect to another address on this site */
function moved(request, pathname, dropParam) {
  const url = new URL(request.url);
  url.pathname = pathname;
  if (dropParam) url.searchParams.delete(dropParam);
  return NextResponse.redirect(url, 301);
}

export function middleware(request) {
  const { searchParams } = request.nextUrl;
  const fullPath = new URL(request.url).pathname;
  const pathname = fullPath.replace(/(.)\/+$/, '$1');

  // A doctor who is no longer listed -> /team
  if (/^\/doctor\/.*demaili.*$/i.test(pathname)) return moved(request, '/team');

  // Known pages written with capital letters, e.g. /leistungen/Therapien
  if (/^\/leistungen\/therapien$/i.test(pathname) && pathname !== '/leistungen/therapien') {
    return moved(request, '/leistungen/therapien');
  }

  // Vorsorge & Check-up variants (with %20, %26, hyphens, capitals)
  try {
    const decodedPath = decodeURIComponent(pathname).toLowerCase();
    if (/^\/(leistungen|service)\/.*vorsorge.*check/.test(decodedPath) && pathname !== '/leistungen/vorsorge-checkup') {
      return moved(request, '/leistungen/vorsorge-checkup');
    }
  } catch {
    // ignore decode error
  }

  // 1. Return HTTP 410 Gone for historical WordPress URLs that have no replacement
  for (const pattern of GONE_PATTERNS) {
    if (pattern.test(pathname)) {
      return new NextResponse(null, {
        status: 410,
        statusText: 'Gone',
        headers: {
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400',
        },
      });
    }
  }

  // 2. WordPress search (?s=...) and pagination (?_page=2)
  if (searchParams.has('s')) return moved(request, '/', 's');
  if (searchParams.has('_page')) return moved(request, '/', '_page');

  // 3. WordPress rest_route
  if (searchParams.has('rest_route')) {
    return new NextResponse(null, {
      status: 410,
      statusText: 'Gone',
      headers: {
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  // 4. No slash at the end
  if (pathname !== fullPath) return moved(request, pathname);

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|site.webmanifest).*)',
  ],
};
