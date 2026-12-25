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

export function middleware(request) {
  const { pathname, searchParams } = request.nextUrl;

  // Specific 301 redirects for SEO recovery
  // A) Dr. Demaili -> /team
  if (
    pathname === '/team/fiknete-demaili' ||
    pathname === '/team/fiknete-demaili/' ||
    /^\/doctor\/.*demaili.*$/i.test(pathname)
  ) {
    const url = request.nextUrl.clone();
    url.pathname = '/team';
    return NextResponse.redirect(url, 301);
  }

  // C) /leistungen/Therapien (uppercase) -> /leistungen/therapien
  if (pathname === '/leistungen/Therapien' || pathname === '/leistungen/Therapien/') {
    const url = request.nextUrl.clone();
    url.pathname = '/leistungen/therapien';
    return NextResponse.redirect(url, 301);
  }

  // B) Vorsorge & Check-up variants (with %20, %26, hyphens, uppercase) -> /leistungen/vorsorge-checkup
  try {
    const decodedPath = decodeURIComponent(pathname).toLowerCase();
    if (decodedPath.includes('vorsorge') && decodedPath.includes('check')) {
      if (pathname !== '/leistungen/vorsorge-checkup') {
        const url = request.nextUrl.clone();
        url.pathname = '/leistungen/vorsorge-checkup';
        return NextResponse.redirect(url, 301);
      }
    }
  } catch (e) {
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

  // 2. Strip WordPress search query params (?s=...)
  if (searchParams.has('s')) {
    const url = request.nextUrl.clone();
    url.searchParams.delete('s');
    url.pathname = '/';
    return NextResponse.redirect(url, 301);
  }

  // 3. Strip WordPress pagination query params (?_page=2)
  if (searchParams.has('_page')) {
    const url = request.nextUrl.clone();
    url.searchParams.delete('_page');
    url.pathname = '/';
    return NextResponse.redirect(url, 301);
  }

  // 4. Strip rest_route query params
  if (searchParams.has('rest_route')) {
    return new NextResponse(null, {
      status: 410,
      statusText: 'Gone',
      headers: {
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|site.webmanifest).*)',
  ],
};
