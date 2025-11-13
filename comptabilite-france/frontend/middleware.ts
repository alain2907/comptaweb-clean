import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Pages publiques (pas besoin d'être connecté)
  const publicPaths = ['/login', '/login-firebase', '/dashboard-firebase', '/configurer-backend', '/mon-uid', '/selection-entreprise', '/telecharger', '/_next', '/favicon.ico', '/api'];
  const isPublicPath = publicPaths.some(path => pathname.startsWith(path));

  if (isPublicPath) {
    return NextResponse.next();
  }

  // Vérifier le token d'authentification
  const token = request.cookies.get('auth_token')?.value;

  if (!token) {
    // Rediriger vers login Firebase si pas de token
    const loginUrl = new URL('/login-firebase', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
