import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Topic: Middleware - runs before every request
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Log all requests (for debugging)
  console.log(`[${new Date().toISOString()}] ${request.method} ${pathname}`);
  
  // Example: Add custom header
  const response = NextResponse.next();
  response.headers.set('X-Custom-Header', 'E-Shop-Pages-Router');
  
  // Example: Redirect old URLs
  if (pathname === '/shop') {
    return NextResponse.redirect(new URL('/products', request.url));
  }
  
  // Topic: Accessing cookies
  const cartCookie = request.cookies.get('cart');
  if (cartCookie) {
    console.log('Cart cookie found:', cartCookie.value);
  }
  
  return response;
}

// Configure which routes use middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico (favicon)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};