import { clerkMiddleware } from '@clerk/nextjs/server';

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = req.nextUrl;

  const publicRoutes = ['/', '/sign-in', '/sign-up'];
  const isPublicRoute = publicRoutes.some(route => pathname === route);

  const ignoredRoutes = ['/api/webhook/clerk'];
  const isIgnoredRoute = ignoredRoutes.some(route => pathname.startsWith(route));

  if (!isPublicRoute && !isIgnoredRoute) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    '/((?!.*\\..*|_next).*)',
    '/',
    '/(api|trpc)(.*)'
  ],
};