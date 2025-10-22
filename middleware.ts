// import { getToken } from "next-auth/jwt";
// import { signIn } from "next-auth/react";
// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export async function middleware(req: NextRequest) {

//     console.log("Middleware dbjhvsdsjbhib")
//   const url = req.nextUrl.clone();

//   // Allow NextAuth API routes and static files
//   if (
//     url.pathname.startsWith("/api/auth") ||
//     url.pathname.startsWith("/_next") ||
//     url.pathname.includes(".") // static files
//   ) {
//     return NextResponse.next();
//   }

//   // Get JWT token from request
//   const token = await getToken({ 
//     req, 
//     secret: process.env.NEXTAUTH_SECRET,
//     secureCookie: process.env.NODE_ENV === "production"
//   });

//   // Not logged in → redirect to NextAuth signin which will redirect to Keycloak
//   if (!token) {
//     signIn('keycloak');
//     const signInUrl = new URL("/api/auth/signin", req.url);
//     signInUrl.searchParams.set("callbackUrl", req.url);
//     return NextResponse.redirect(signInUrl);
//   }

//   // Check user role
//   if (token.user?.role?.toLowerCase() !== "admin") {
//     url.pathname = "/forbidden";
//     return NextResponse.redirect(url);
//   }

//   // User is admin → allow access
//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     /*
//      * Match all request paths except for the ones starting with:
//      * - api/auth (NextAuth API routes)
//      * - _next/static (static files)
//      * - _next/image (image optimization files)
//      * - favicon.ico (favicon file)
//      * - signin (signin page)
//      * - forbidden (forbidden page)
//      */
//     "/((?!api/auth|_next/static|_next/image|favicon.ico|signin|forbidden).*)",
//   ],
// };
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  console.log("Middleware checking auth for:", req.nextUrl.pathname);
  
  const url = req.nextUrl.clone();

  // Get JWT token from request
  const token = await getToken({ 
    req, 
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production"
  });

  // Not logged in → redirect to NextAuth signin which will redirect to Keycloak
  if (!token) {
    const signInUrl = new URL("/api/auth/signin", req.url);
    signInUrl.searchParams.set("callbackUrl", req.url);
    return NextResponse.redirect(signInUrl);
  }

  // Check user role - only admin can access
  if (token.user?.role?.toLowerCase() !== "admin") {
    url.pathname = "/forbidden";
    return NextResponse.redirect(url);
  }

  // User is authenticated admin → allow access
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - login (login page)
     * - signin (signin page)
     * - forbidden (forbidden page)
     * - public (public folder)
     * - / (root page - just redirects)
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico|login|signin|forbidden|public|^/$).*)",
  ],
};