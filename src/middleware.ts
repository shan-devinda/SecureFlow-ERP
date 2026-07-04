import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { updateSession, getSession } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  const isAuthRoute = request.nextUrl.pathname.startsWith('/login');
  const isStatic = request.nextUrl.pathname.startsWith('/_next') || request.nextUrl.pathname.includes('.');

  if (isStatic) return NextResponse.next();

  // Try to update the session to refresh its expiry
  await updateSession(request);

  // We fetch the session again from the cookies to check authentication
  // Note: getSession internally uses Next.js cookies() which works in middleware
  const sessionCookie = request.cookies.get('erp_session')?.value;
  
  if (!sessionCookie && !isAuthRoute) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (sessionCookie && isAuthRoute) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
