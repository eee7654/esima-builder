// src/middleware.js
import { NextResponse } from 'next/server';
import { i18n } from './constants/i18n-config';

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }
  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );
  if (pathnameIsMissingLocale) {
    const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
    const locale = (cookieLocale && i18n.locales.includes(cookieLocale))
        ? cookieLocale
        : i18n.defaultLocale;
    return NextResponse.redirect(
      new URL(`/${locale}${pathname === '/' ? '' : pathname}${search}`, request.url)
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};